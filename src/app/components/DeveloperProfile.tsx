type DeveloperProfileData = {
  name: string;
  experience: number;
  skills: string[];
  projects: {
    name: string;
    description: string;
  }[];
};

type DeveloperProfileProps = {
  profile: DeveloperProfileData | null;
  loading: boolean;
};

export default function DeveloperProfile({
  profile,
  loading,
}: DeveloperProfileProps) {
  return (
    <section className="mt-8">
      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <div className="h-6 w-48 animate-pulse rounded bg-slate-800" />

          <div className="mt-6 h-20 animate-pulse rounded bg-slate-800" />

          <div className="mt-4 h-20 animate-pulse rounded bg-slate-800" />
        </div>
      ) : profile ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          {/* Profile Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-400">
                Developer Profile
              </p>

              <h3 className="mt-1 text-2xl font-bold">
                {profile.name}
              </h3>
            </div>

            <div className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              {profile.experience} years experience
            </div>
          </div>

          {/* Skills */}
          <div className="mt-8">
            <h4 className="text-sm font-medium text-slate-300">
              Skills
            </h4>

            <div className="mt-3 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-700 bg-slate-950 px-3 py-1.5 text-sm text-slate-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="mt-8">
            <h4 className="text-sm font-medium text-slate-300">
              Projects
            </h4>

            {profile.projects.length > 0 ? (
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {profile.projects.map((project) => (
                  <div
                    key={project.name}
                    className="rounded-xl border border-slate-800 bg-slate-950 p-5"
                  >
                    <h5 className="font-semibold">
                      {project.name}
                    </h5>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-slate-500">
                No projects available.
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 text-slate-400">
          Select a developer to explore their profile.
        </div>
      )}
    </section>
  );
}