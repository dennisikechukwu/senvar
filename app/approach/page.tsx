import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Approach } from "@/components/sections/approach";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Engagements } from "@/components/sections/engagements";
import { ExampleEngagement } from "@/components/sections/example-engagement";
import { approachPage as copy } from "@/content/approach";

export const metadata: Metadata = pageMetadata({ ...copy.metadata, path: "/approach" });

export default function ApproachPage() {
  return (
    <>
      {/* The pinned Plan → Build → Improve section opens this page. */}
      <Approach asPageIntro />

      <div className="atmosphere">
        <ExampleEngagement />
        <Engagements />
      </div>

      <ClosingCta />
    </>
  );
}
