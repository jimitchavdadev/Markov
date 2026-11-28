import { Card, CardHeader, CardTitle, CardContent } from "@markov/ui";

export function DualModeGuide() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="border-blue-900/40 bg-blue-950/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-blue-400">Mode 1: Developer-First (Code)</CardTitle>
            <span className="text-xs px-2 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-700/60">
              Typed SDK
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Developers define contracts, schemas, and custom middleware pipelines directly in code.
          </p>
        </CardHeader>
        <CardContent>
          <pre className="text-xs font-mono bg-slate-950 p-3 rounded border border-slate-800 text-slate-300 overflow-x-auto leading-relaxed">
{`import { createMarkov, consentGuard } from '@markov/sdk';

const markov = createMarkov<{
  checkout: { amount: number; currency: string }
}>({ siteId: 'my-store' });

// Fully auditable in code
await markov.track('checkout', {
  amount: 99.00,
  currency: 'USD'
});`}
          </pre>
        </CardContent>
      </Card>

      <Card className="border-purple-900/40 bg-purple-950/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-purple-400">Mode 2: Classic UI Tag Manager</CardTitle>
            <span className="text-xs px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 border border-purple-700/60">
              1-Line Script Tag
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Implement once in HTML. Autotracks clicks & pageviews; manage all tags visually from the UI.
          </p>
        </CardHeader>
        <CardContent>
          <pre className="text-xs font-mono bg-slate-950 p-3 rounded border border-slate-800 text-slate-300 overflow-x-auto leading-relaxed">
{`<!-- Paste once in <head>. Zero further code required! -->
<script 
  src="https://cdn.markov.dev/markov.global.js" 
  data-site-id="my-store" 
  data-auto-track="true">
</script>

<!-- All triggers & tags configured above in UI -->`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
