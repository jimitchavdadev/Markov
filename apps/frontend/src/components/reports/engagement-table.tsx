import { SAMPLE_PAGES } from "./sample-reports-data";

export function EngagementTable() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-tertiary">touch_app</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Pages and Screens Engagement
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-tertiary bg-tertiary/10 border border-tertiary/20 px-2 py-0.5 rounded font-medium text-xs">
          Event &amp; Page Scoped
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Page Path &amp; Screen Title</th>
              <th className="py-2.5 px-3 text-right">Views</th>
              <th className="py-2.5 px-3 text-right">Users</th>
              <th className="py-2.5 px-3 text-right">Avg Attention</th>
              <th className="py-2.5 px-3 text-right">Key Events</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_PAGES.map((page) => (
              <tr key={page.path} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3">
                  <div className="text-on-surface font-medium truncate max-w-sm">{page.title}</div>
                  <div className="text-on-surface-variant font-mono text-[11px] truncate">{page.path}</div>
                </td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{page.views.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{page.users.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-medium">{page.avgEngagementTime}</td>
                <td className="py-2.5 px-3 text-right text-secondary font-mono font-medium">{page.conversions.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
