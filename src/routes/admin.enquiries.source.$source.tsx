import { createFileRoute } from "@tanstack/react-router";

import { CrudPage } from "./../components/admin/CrudPage";
import { RESOURCES } from "./../components/admin/resources";

const LABELS: Record<string, string> = {
  home: "Home page enquiries",
  package: "Package enquiries",
  deal: "Deal enquiries",
  activity: "UAE activity enquiries",
  visa: "Visa enquiries",
  hotel: "Hotel enquiries",
};

export const Route = createFileRoute("/admin/enquiries/source/$source")({
  ssr: false,
  component: EnquiriesBySource,
});

function EnquiriesBySource() {
  const { source } = Route.useParams();
  return (
    <CrudPage
      resource={RESOURCES.enquiries}
      title={LABELS[source] ?? `${source} enquiries`}
      subtitle={`Showing enquiries submitted from the ${source} form.`}
      filter={(row) => String(row.source ?? "") === source}
    />
  );
}