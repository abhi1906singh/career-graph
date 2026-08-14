type StatsProps = {
  developers: number;
  skills: number;
  careerRoles: number;
};

export default function Stats({
  developers,
  skills,
  careerRoles,
}: StatsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-3">
      <StatCard
        value={developers}
        label="Developers"
      />

      <StatCard
        value={skills}
        label="Skills"
      />

      <StatCard
        value={careerRoles}
        label="Career Roles"
      />
    </section>
  );
}

function StatCard({
  value,
  label,
}: {
  value: number | string;
  label: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-3xl font-bold">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-400">
        {label}
      </p>
    </div>
  );
}