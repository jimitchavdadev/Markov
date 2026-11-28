import { Card, CardHeader, CardTitle, CardContent } from "@markov/ui";
import { fetchEvents } from "../../lib/api-client";
import { EventsTable } from "../../components/events-table";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await fetchEvents("default-site", 50);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">
          Event Stream
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Cryptographically anonymized events ingested from Web SDK & Server Dispatchers.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ingested Events ({events.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <EventsTable events={events} emptyMessage="No events found for site 'default-site'." />
        </CardContent>
      </Card>
    </div>
  );
}
