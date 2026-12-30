import { Suspense } from "react";
import type { MajorDetail } from "@/lib/api/types";
import { AboutMajor } from "./about-major";
import { CompareCard } from "./compare-card";
import { DetailSection } from "./detail-section";
import { MajorFitCard } from "./major-fit-card";
import { MajorHeader } from "./major-header";

export function MajorDetailView({ major }: { major: MajorDetail }) {
  return (
    <div className="flex flex-col gap-6">
      <MajorHeader major={major} />
      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <DetailSection title="하는 일">
            <AboutMajor major={major} />
          </DetailSection>
          {major.seniorAdvice && (
            <DetailSection title="선배 조언">
              <blockquote className="border-l-4 border-recommended pl-5 text-body-m whitespace-pre-line">
                &ldquo;{major.seniorAdvice}&rdquo;
              </blockquote>
            </DetailSection>
          )}
        </div>
        <aside className="flex flex-col gap-6 xl:w-105 xl:shrink-0">
          <Suspense>
            <MajorFitCard majorId={major.majorId} />
            <CompareCard major={major} />
          </Suspense>
        </aside>
      </div>
    </div>
  );
}
