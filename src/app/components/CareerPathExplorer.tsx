"use client";

import { useState } from "react";

type CareerPathExplorerProps = {
  skills: string[];
};

export default function CareerPathExplorer({
  skills,
}: CareerPathExplorerProps) {
  const [fromSkill, setFromSkill] = useState(
    skills[0] ?? ""
  );

  const [toSkill, setToSkill] = useState(
    skills[1] ?? ""
  );

  const [careerPath, setCareerPath] = useState<
    string[] | null
  >(null);

  const [pathLoading, setPathLoading] = useState(false);
  const [pathMessage, setPathMessage] = useState("");

  async function findCareerPath() {
    if (
      !fromSkill ||
      !toSkill ||
      fromSkill === toSkill
    ) {
      return;
    }

    try {
      setPathLoading(true);
      setCareerPath(null);
      setPathMessage("");

      const response = await fetch(
        `/api/path?from=${encodeURIComponent(
          fromSkill
        )}&to=${encodeURIComponent(toSkill)}`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to find path"
        );
      }

      if (result.data) {
        setCareerPath(result.data);
      } else {
        setPathMessage(
          result.message || "No path found"
        );
      }
    } catch (error) {
      console.error(
        "Failed to find career path:",
        error
      );

      setPathMessage(
        "Unable to find career path."
      );
    } finally {
      setPathLoading(false);
    }
  }

  return (
<section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <div>
    <p className="text-sm font-medium text-blue-400">
      CAREER GRAPH EXPLORER
    </p>

    <h3 className="mt-1 text-xl font-semibold">
      Discover technology connections
    </h3>

    <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
      Explore how technologies and skills are connected through the
      career graph and discover the path between them.
    </p>
  </div>

  {/* Search controls */}
  <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_1fr_auto] md:items-end">
    {/* From */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        From technology / skill
      </label>

      <select
        value={fromSkill}
        onChange={(event) => {
          setFromSkill(event.target.value);
          setCareerPath(null);
          setPathMessage("");
        }}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
      >
        {skills.map((skill) => (
          <option key={skill} value={skill}>
            {skill}
          </option>
        ))}
      </select>
    </div>

    {/* Arrow */}
    <div className="hidden pb-3 text-center text-xl text-slate-500 md:block">
      →
    </div>

    {/* To */}
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-300">
        To technology / skill
      </label>

      <select
        value={toSkill}
        onChange={(event) => {
          setToSkill(event.target.value);
          setCareerPath(null);
          setPathMessage("");
        }}
        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-blue-500"
      >
        {skills.map((skill) => (
          <option key={skill} value={skill}>
            {skill}
          </option>
        ))}
      </select>
    </div>

    {/* Button */}
    <button
      onClick={findCareerPath}
      disabled={
        pathLoading ||
        !fromSkill ||
        !toSkill ||
        fromSkill === toSkill
      }
      className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pathLoading ? "Finding..." : "Find Path"}
    </button>
  </div>

  {/* Connection result */}
  {careerPath && (
    <div className="mt-8 rounded-xl border border-blue-500/20 bg-slate-950 p-6">
      <div>
        <p className="text-sm font-medium text-blue-400">
          CONNECTION FOUND
        </p>

        <p className="mt-1 text-sm text-slate-400">
          The graph found a connection between these technologies.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {careerPath.map((skill, index) => (
          <div
            key={`${skill}-${index}`}
            className="flex items-center gap-3"
          >
            <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300">
              {skill}
            </span>

            {index < careerPath.length - 1 && (
              <span className="text-lg text-slate-500">
                →
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">
          Shortest path discovered using the career graph
        </p>
      </div>
    </div>
  )}

  {/* No path */}
  {pathMessage && (
    <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4">
      <p className="text-sm text-slate-400">
        {pathMessage}
      </p>
    </div>
  )}
</section>
  );
}