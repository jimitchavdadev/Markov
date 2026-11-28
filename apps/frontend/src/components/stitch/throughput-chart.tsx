export function ThroughputChart() {
  return (
    <div className="bg-surface-container-low p-space-sm md:p-space-md rounded mb-space-md shadow-sm border border-surface-container">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-space-sm">
        <div className="flex flex-wrap items-center gap-x-space-md gap-y-1">
          <div className="flex items-center gap-space-xs">
            <span className="material-symbols-outlined text-[18px] text-primary">equalizer</span>
            <span className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              Throughput & Type Matrix (Last 60s)
            </span>
          </div>
          <div className="hidden sm:flex flex-wrap items-center gap-x-space-sm gap-y-1 font-code-compact text-code-compact">
            <span className="flex items-center gap-1 text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-primary" />$pageview (48%)
            </span>
            <span className="flex items-center gap-1 text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-tertiary" />checkout_comp (22%)
            </span>
            <span className="flex items-center gap-1 text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-secondary" />button_click (18%)
            </span>
            <span className="flex items-center gap-1 text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-error" />form_submit (8%)
            </span>
          </div>
        </div>

        <div className="flex items-center gap-space-sm self-end sm:self-auto">
          <span className="font-code-compact text-code-compact text-on-surface-variant hidden lg:inline">
            Window: 1000ms bins
          </span>
          <span className="px-space-xs py-0.5 rounded bg-surface-container font-code-compact text-code-compact text-primary font-semibold border border-surface-container">
            LIVE INGESTION
          </span>
        </div>
      </div>

      {/* Scaled SVG Chart Canvas */}
      <div className="w-full h-24 sm:h-28 relative overflow-hidden bg-surface-container-lowest rounded p-1 border border-surface-container">
        <svg className="w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1000 80">
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="areaGradientSecondary" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--color-tertiary)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--color-tertiary)" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <line stroke="var(--color-outline-variant)" strokeDasharray="4 4" strokeWidth="0.75" x1="0" x2="1000" y1="20" y2="20" />
          <line stroke="var(--color-outline-variant)" strokeDasharray="4 4" strokeWidth="0.75" x1="0" x2="1000" y1="50" y2="50" />
          <path
            d="M0,75 L20,70 L50,68 L90,62 L130,65 L170,58 L210,60 L250,52 L290,56 L330,48 L370,50 L410,44 L450,49 L490,40 L530,44 L570,39 L610,45 L650,38 L690,42 L730,34 L770,38 L810,30 L850,34 L890,28 L930,32 L970,25 L1000,24 L1000,80 L0,80 Z"
            fill="url(#areaGradientSecondary)"
          />
          <path
            d="M0,75 L20,70 L50,68 L90,62 L130,65 L170,58 L210,60 L250,52 L290,56 L330,48 L370,50 L410,44 L450,49 L490,40 L530,44 L570,39 L610,45 L650,38 L690,42 L730,34 L770,38 L810,30 L850,34 L890,28 L930,32 L970,25 L1000,24"
            stroke="var(--color-tertiary)"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <path
            d="M0,60 L30,55 L70,52 L110,45 L150,48 L190,38 L230,41 L270,32 L310,36 L350,26 L390,29 L430,22 L470,26 L510,18 L550,24 L590,16 L630,22 L670,14 L710,19 L750,11 L790,16 L830,9 L870,14 L910,8 L950,12 L980,6 L1000,8 L1000,80 L0,80 Z"
            fill="url(#areaGradient)"
          />
          <path
            d="M0,60 L30,55 L70,52 L110,45 L150,48 L190,38 L230,41 L270,32 L310,36 L350,26 L390,29 L430,22 L470,26 L510,18 L550,24 L590,16 L630,22 L670,14 L710,19 L750,11 L790,16 L830,9 L870,14 L910,8 L950,12 L980,6 L1000,8"
            stroke="var(--color-primary)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <circle className="animate-pulse" cx="1000" cy="8" fill="var(--color-primary)" r="3" />
        </svg>
        <div className="absolute bottom-1 right-2 font-code-compact text-code-compact text-primary bg-surface-container-lowest/90 px-1.5 py-0.5 rounded border border-surface-container font-mono">
          34,198 ev/s max
        </div>
      </div>
    </div>
  );
}

export const StitchThroughputChart = ThroughputChart;
