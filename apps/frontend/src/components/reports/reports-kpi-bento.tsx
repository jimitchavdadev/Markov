export function ReportsKpiBento() {
  const kpis = [
    {
      title: "Total Users",
      value: "144,800",
      subtext: "+18.4% vs prior 28d",
      badge: "Active",
      badgeColor: "text-primary bg-primary/10 border-primary/20",
      icon: "group",
      iconColor: "text-primary",
    },
    {
      title: "Engaged Sessions",
      value: "138,400",
      subtext: "71.4% engagement rate",
      badge: "High Intent",
      badgeColor: "text-tertiary bg-tertiary/10 border-tertiary/20",
      icon: "trending_up",
      iconColor: "text-tertiary",
    },
    {
      title: "Total Revenue",
      value: "$343,450.00",
      subtext: "+24.8% ecommerce growth",
      badge: "Monetized",
      badgeColor: "text-secondary bg-secondary/10 border-secondary/20",
      icon: "payments",
      iconColor: "text-secondary",
    },
    {
      title: "Avg Engagement Time",
      value: "2m 14s",
      subtext: "+12.3% active attention",
      badge: "L1 Retention",
      badgeColor: "text-primary bg-primary/10 border-primary/20",
      icon: "timer",
      iconColor: "text-primary",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-md">
      {kpis.map((kpi) => (
        <div
          key={kpi.title}
          className="bg-surface-container-low p-space-md md:p-space-lg rounded-xl flex flex-col justify-between shadow-sm relative overflow-hidden border border-surface-container"
        >
          <div className="flex items-center justify-between mb-space-sm">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider font-semibold">
              {kpi.title}
            </span>
            <span className={`font-code-compact text-code-compact px-1.5 py-0.5 rounded border ${kpi.badgeColor} font-medium text-[10px]`}>
              {kpi.badge}
            </span>
          </div>

          <div className="flex items-baseline gap-space-sm my-1">
            <span className="font-display-lg text-display-lg text-on-surface font-bold tracking-tight">
              {kpi.value}
            </span>
          </div>

          <div className="mt-space-sm pt-space-xs flex items-center justify-between font-code-compact text-code-compact text-on-surface-variant border-t border-surface-container text-xs">
            <span className="text-primary font-medium">{kpi.subtext}</span>
            <span className={`material-symbols-outlined text-[16px] ${kpi.iconColor}`}>{kpi.icon}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
