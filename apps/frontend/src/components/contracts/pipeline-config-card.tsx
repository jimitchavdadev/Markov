"use client";

import { useState } from "react";

export function PipelineConfigCard() {
  const [copiedConfig, setCopiedConfig] = useState(false);

  const handleCopyConfig = () => {
    const code = `import { MarkovClient } from '@markov/tracker';
import { createConsentGuard, scrubPII, zstdCompressor, beaconDispatcher } from '@markov/tracker/middleware';

export const markov = new MarkovClient({
  appId: 'app_live_8390b1',
  collectorUrl: 'https://ingest.markov.io/v1/beacon',
  debug: false
})
  .use(createConsentGuard({ strictGDPR: true, respectDNT: true, categoriesAllowed: ['analytics', 'telemetry'] }))
  .use(scrubPII({ stripKeys: ['email', 'phone', 'ip_address', 'auth_bearer'], saltWithDailyBlake3: true }))
  .use(zstdCompressor({ level: 3 }))
  .use(beaconDispatcher({ fallbackToWebSocket: true }));`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code);
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2000);
    }
  };

  return (
    <div className="lg:col-span-6 bg-surface-container-low rounded-lg p-space-md flex flex-col gap-space-sm shadow-sm border border-surface-container">
      <div className="flex items-center justify-between pb-space-xs">
        <div className="flex items-center gap-space-xs">
          <span className="material-symbols-outlined text-[16px] text-secondary">
            integration_instructions
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
            Client Pipeline Initialization
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <span className="font-code-compact text-code-compact text-on-surface-variant">
            markov.config.ts
          </span>
          <button
            onClick={handleCopyConfig}
            className="bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface px-space-xs py-0.5 rounded transition-colors border border-surface-container"
            type="button"
          >
            <span className="material-symbols-outlined text-[14px]">
              {copiedConfig ? "done" : "content_copy"}
            </span>
          </button>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded p-space-sm font-code-default text-code-default leading-relaxed overflow-x-auto shadow-inner text-on-surface border border-surface-container font-mono text-xs">
        <div><span className="text-secondary font-semibold">import</span> &#123; MarkovClient &#125; <span className="text-secondary font-semibold">from</span> <span className="text-primary">&apos;@markov/tracker&apos;</span>;</div>
        <div><span className="text-secondary font-semibold">import</span> &#123;</div>
        <div className="pl-4">createConsentGuard, scrubPII, zstdCompressor, beaconDispatcher</div>
        <div>&#125; <span className="text-secondary font-semibold">from</span> <span className="text-primary">&apos;@markov/tracker/middleware&apos;</span>;</div>
        <div className="text-on-surface-variant/70 my-1">// Initialize tracker instance with composable chain</div>
        <div><span className="text-secondary font-semibold">export const</span> markov = <span className="text-secondary font-semibold">new</span> MarkovClient(&#123;</div>
        <div className="pl-4">appId: <span className="text-primary">&apos;app_live_8390b1&apos;</span>,</div>
        <div className="pl-4">collectorUrl: <span className="text-primary">&apos;https://ingest.markov.io/v1/beacon&apos;</span>,</div>
        <div className="pl-4">debug: <span className="text-secondary font-semibold">false</span></div>
        <div>&#125;)</div>
        <div className="pl-4">.use(createConsentGuard(&#123; strictGDPR: <span className="text-secondary font-semibold">true</span>, respectDNT: <span className="text-secondary font-semibold">true</span> &#125;))</div>
        <div className="pl-4">.use(scrubPII(&#123; stripKeys: [&apos;email&apos;, &apos;card&apos;, &apos;bearer&apos;], saltWithDailyBlake3: <span className="text-secondary font-semibold">true</span> &#125;))</div>
        <div className="pl-4">.use(zstdCompressor(&#123; level: <span className="text-primary font-mono">3</span> &#125;))</div>
        <div className="pl-4">.use(beaconDispatcher(&#123; fallbackToWebSocket: <span className="text-secondary font-semibold">true</span> &#125;));</div>
      </div>

      <div className="bg-surface-container p-space-sm rounded flex items-center justify-between text-code-compact font-code-compact border border-surface-container">
        <div className="flex items-center gap-1.5 text-on-surface-variant">
          <span className="material-symbols-outlined text-[14px] text-primary">verified</span>
          Tree-shaken bundle size: <strong className="text-on-surface">1.2 kB gzip</strong>
        </div>
        <span className="text-tertiary">Zero external polyfills</span>
      </div>
    </div>
  );
}
