type CareerRole = {
  role: string;
  matchedSkills: number;
};

type CareerRecommendationsProps = {
  recommendations: CareerRole[];
};

export default function CareerRecommendations({
  recommendations,
}: CareerRecommendationsProps) {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <div>
        <p className="text-sm font-medium text-blue-400">
          CAREER RECOMMENDATIONS
        </p>

        <h3 className="mt-1 text-xl font-semibold">
          Roles matching your skills
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Career roles ranked by the number of matching skills.
        </p>
      </div>

      {recommendations.length > 0 ? (
        <div className="mt-6 space-y-3">
          {recommendations.slice(0, 5).map(
            (recommendation, index) => (
              <div
                key={recommendation.role}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-4"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-sm font-medium text-slate-300">
                    {index + 1}
                  </span>

                  <span className="font-medium">
                    {recommendation.role}
                  </span>
                </div>

                <span className="text-sm text-blue-400">
                  {recommendation.matchedSkills} matched skills
                </span>
              </div>
            )
          )}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-500">
          No career recommendations available.
        </div>
      )}
    </section>
  );
}