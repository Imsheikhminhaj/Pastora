import type { Exhibit } from "@/data/exhibits";
import { ExhibitionSection } from "./ExhibitionSection";

export function AncientEgyptSection({ exhibits }: { exhibits: Exhibit[] }) {
  return (
    <ExhibitionSection
      exhibits={exhibits}
      meta={{
        id: "explore-ancient-egypt",
        eyebrow: "Featured Exhibition · Nile Galleries",
        heading: "Explore Ancient Egypt",
        subtitle:
          "From Old Kingdom monumental limestone to New Kingdom royal gold — examine five landmark treasures through archival commentary, provenance timelines, and interactive 3D scans.",
        roomSummary: "Rooms 02–05",
      }}
    />
  );
}
