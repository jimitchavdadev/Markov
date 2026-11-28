import { SAMPLE_DEVICES } from "./sample-reports-data";

export function TechDemographicsCard() {
  const topBrowsers = [
    { name: "Chrome", share: 64.2, users: "92,960" },
    { name: "Safari", share: 22.4, users: "32,430" },
    { name: "Edge", share: 7.8, users: "11,290" },
    { name: "Firefox", share: 5.6, users: "8,120" },
  ];

  const topCountries = [
    { country: "United States", share: 44.5, sessions: "64,400" },
    { country: "United Kingdom", share: 14.2, sessions: "20,560" },
    { country: "Germany", share: 11.8, sessions: "17,080" },
    { country: "Japan", share: 8.4, sessions: "12,160" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
      {/* Device Breakdown */}
      <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col justify-between">
        <div>
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold block mb-space-sm">
            Device Category
          </span>
          <div className="space-y-space-sm">
            {SAMPLE_DEVICES.map((d) => (
              <div key={d.name} className="space-y-1">
                <div className="flex justify-between text-xs font-code-compact text-code-compact">
                  <span className="text-on-surface font-medium flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-tertiary">{d.icon}</span>
                    {d.name}
                  </span>
                  <span className="text-primary font-semibold">{d.percent}%</span>
                </div>
                <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${d.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Browsers */}
      <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col justify-between">
        <div>
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold block mb-space-sm">
            Browser Share
          </span>
          <div className="space-y-space-xs font-code-compact text-code-compact text-xs">
            {topBrowsers.map((b) => (
              <div key={b.name} className="flex justify-between items-center p-space-xs bg-surface-container rounded">
                <span className="text-on-surface font-medium">{b.name}</span>
                <span className="text-tertiary font-mono">{b.share}% ({b.users})</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Countries */}
      <div className="bg-surface-container-low rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col justify-between">
        <div>
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold block mb-space-sm">
            Top Geographies (Netblock Masked)
          </span>
          <div className="space-y-space-xs font-code-compact text-code-compact text-xs">
            {topCountries.map((c) => (
              <div key={c.country} className="flex justify-between items-center p-space-xs bg-surface-container rounded">
                <span className="text-on-surface font-medium">{c.country}</span>
                <span className="text-secondary font-mono">{c.share}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
