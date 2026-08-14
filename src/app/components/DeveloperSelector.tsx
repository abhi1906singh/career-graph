"use client";

type Developer = {
  name: string;
  experience: number;
};

type DeveloperSelectorProps = {
  developers: Developer[];
  selectedDeveloper: string;
  setSelectedDeveloper: (name: string) => void;
  loading: boolean;
  error: string;
};

export default function DeveloperSelector({
  developers,
  selectedDeveloper,
  setSelectedDeveloper,
  loading,
  error,
}: DeveloperSelectorProps) {
  return (
    <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <label className="mb-2 block text-sm font-medium text-slate-300">
        Select a developer
      </label>

      {loading ? (
        <div className="h-11 animate-pulse rounded-lg bg-slate-800" />
      ) : error ? (
        <div className="rounded-lg border border-red-900 bg-red-950/40 p-3 text-sm text-red-300">
          {error}
        </div>
      ) : developers.length === 0 ? (
        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm text-slate-400">
          No developers found.
        </div>
      ) : (
        <select
          value={selectedDeveloper}
          onChange={(event) =>
            setSelectedDeveloper(event.target.value)
          }
          className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-500"
        >
          {developers.map((developer) => (
            <option
              key={developer.name}
              value={developer.name}
            >
              {developer.name} — {developer.experience} years
            </option>
          ))}
        </select>
      )}
    </section>
  );
}