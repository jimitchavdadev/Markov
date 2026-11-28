import { SAMPLE_ECOMMERCE } from "./sample-reports-data";

export function MonetizationTable() {
  return (
    <div className="bg-surface-container-low rounded-xl p-space-md md:p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[20px] text-secondary">shopping_cart</span>
          <h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Ecommerce Purchases &amp; Item Funnels
          </h2>
        </div>
        <span className="font-code-compact text-code-compact text-secondary bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded font-medium text-xs">
          Item-Scoped Conversions
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left font-code-compact text-code-compact text-xs border-collapse">
          <thead>
            <tr className="border-b border-surface-container text-on-surface-variant font-label-caps uppercase">
              <th className="py-2.5 px-3">Item Name &amp; SKU</th>
              <th className="py-2.5 px-3 text-right">Views</th>
              <th className="py-2.5 px-3 text-right">Cart Adds</th>
              <th className="py-2.5 px-3 text-right">Cart-to-View</th>
              <th className="py-2.5 px-3 text-right">Purchases</th>
              <th className="py-2.5 px-3 text-right">Item Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container/60">
            {SAMPLE_ECOMMERCE.map((item) => (
              <tr key={item.itemId} className="hover:bg-surface-container/60 transition-colors">
                <td className="py-2.5 px-3">
                  <div className="text-on-surface font-medium truncate max-w-sm">{item.name}</div>
                  <div className="text-on-surface-variant font-mono text-[11px]">{item.itemId} • {item.category}</div>
                </td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{item.views.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-on-surface font-mono">{item.cartAdds.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-tertiary font-medium">{item.cartToViewRate}%</td>
                <td className="py-2.5 px-3 text-right text-secondary font-mono font-medium">{item.purchases.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right text-primary font-semibold font-mono">
                  ${item.revenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
