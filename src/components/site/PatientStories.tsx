import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { PATIENT_STORIES, MORE_PATIENT_STORIES_URL, patientStoryEmbedUrl } from "@/data/patient-stories";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Section, SectionHeading } from "./Blocks";

export function PatientStoriesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeStory = activeIndex === null ? undefined : PATIENT_STORIES[activeIndex];

  return (
    <Section id="patient-stories">
      <SectionHeading
        eyebrow="Patient Experiences"
        title="Real Experiences. Real Patient Stories."
        sub="Listen to experiences shared by patients who have visited BBETTER Ayurveda."
      />
      <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {PATIENT_STORIES.map((story, index) => (
          <article key={story.id} className="overflow-hidden rounded-lg border border-border bg-card shadow-soft transition-shadow hover:shadow-card">
            <Button
              variant="ghost"
              onClick={() => setActiveIndex(index)}
              aria-label={`Watch Video — Patient Story ${String(index + 1).padStart(2, "0")}`}
              className="group relative block h-auto w-full overflow-hidden rounded-none p-0 text-left"
            >
              <span className="relative block aspect-[9/16] w-full overflow-hidden bg-primary-deep">
                <img
                  src={story.thumbnail}
                  alt={`Patient Story ${String(index + 1).padStart(2, "0")} video preview`}
                  width={480}
                  height={360}
                  loading="lazy"
                  decoding="async"
                  className="absolute left-1/2 top-1/2 h-full w-auto max-w-none -translate-x-1/2 -translate-y-1/2"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-primary-deep/10 transition-colors group-hover:bg-primary-deep/25">
                  <span className="grid size-14 place-items-center rounded-full border border-primary-foreground/50 bg-primary/90 text-primary-foreground shadow-card transition-transform motion-safe:group-hover:scale-110">
                    <Play className="ml-1 size-6 fill-current" aria-hidden />
                  </span>
                </span>
              </span>
              <span className="flex flex-col gap-2 p-4 md:p-5">
                <span className="font-display text-base font-semibold tracking-normal text-primary-deep md:text-lg">Patient Story {String(index + 1).padStart(2, "0")}</span>
                <span className="flex items-center gap-2 text-xs font-medium tracking-normal text-primary md:text-sm">Watch Video <ArrowUpRight aria-hidden /></span>
              </span>
            </Button>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" className="h-auto min-h-11 whitespace-normal py-3 text-center tracking-normal">
          <a href={MORE_PATIENT_STORIES_URL} target="_blank" rel="noopener noreferrer">Watch More Patient Stories <ArrowUpRight aria-hidden /></a>
        </Button>
      </div>
      <Dialog open={activeStory !== undefined} onOpenChange={(open) => { if (!open) setActiveIndex(null); }}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-[min(26rem,calc((100dvh-9rem)*9/16))] gap-3 rounded-lg p-3 pt-12">
          <DialogTitle className="text-base tracking-normal">Patient Story {String((activeIndex ?? 0) + 1).padStart(2, "0")}</DialogTitle>
          <DialogDescription className="sr-only">Patient experience shared on BBETTER Ayurveda's YouTube channel.</DialogDescription>
          {activeStory && (
            <iframe
              key={activeStory.id}
              src={patientStoryEmbedUrl(activeStory.id)}
              title={`Patient Story ${String((activeIndex ?? 0) + 1).padStart(2, "0")} — BBETTER Ayurveda`}
              className="aspect-[9/16] w-full rounded-sm border-0 bg-primary-deep"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}