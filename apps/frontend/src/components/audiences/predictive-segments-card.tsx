import { SAMPLE_PREDICTIVE_MODELS } from "./sample-audiences-data";

export function PredictiveSegmentsCard() {
  return (
    <div className="flex flex-col gap-space-md">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        {SAMPLE_PREDICTIVE_MODELS.map((model) => (
          <div
            key={model.id}
            className="bg-surface-container-low rounded-xl p-space-md border border-surface-container shadow-sm flex flex-col justify-between hover:border-primary/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-headline-sm text-headline-sm font-semibold text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-primary text-[18px]">auto_awesome</span>
                  {model.title}
                </span>
                <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-code-compact text-code-compact text-[11px] font-medium border border-primary/20">
                  Ready ({model.readinessScore}% fit)
                </span>
              </div>
              <p className="font-body-muted text-body-muted text-on-surface-variant text-xs mb-4">
                {model.description}
              </p>
              
              <div className="grid grid-cols-2 gap-2 bg-surface-container/60 p-3 rounded-lg border border-surface-container mb-4">
                <div>
                  <div className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">
                    Eligible Cohort Size
                  </div>
                  <div className="font-headline-sm text-headline-sm font-bold text-on-surface font-mono mt-0.5">
                    {model.eligibleUsers.toLocaleString()} users
                  </div>
                </div>
                <div>
                  <div className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[10px]">
                    Predicted Conversion Rate
                  </div>
                  <div className="font-headline-sm text-headline-sm font-bold text-primary font-mono mt-0.5">
                    {model.topPercentileConversionRate}%{" "}
                    <span className="text-[11px] font-normal text-on-surface-variant">
                      (vs {model.benchmarkRate}% avg)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-surface-container/60">
              <span className="text-[11px] text-on-surface-variant font-code-compact text-code-compact">
                Trained on 30M stateless edge events
              </span>
              <button
                type="button"
                className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary/20 font-semibold text-xs transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[14px]">share</span>
                <span>Export Audience</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
