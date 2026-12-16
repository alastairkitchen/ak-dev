import type { Components } from "react-markdown";
import {
  ContentErrorBoundary,
  ContentLoadError,
} from "@/features/content/ContentErrorBoundary";
import { Markdown } from "@/features/content/Markdown";
import { SectionLabel } from "@/features/shared/SectionLabel";
import { PlayerCard } from "./PlayerCard";

// Bold in the doc = highlighted tech name.
const bioComponents: Components = {
  p: ({ children }) => <p>{children}</p>,
  strong: ({ children }) => (
    <strong className="font-semibold text-foreground">{children}</strong>
  ),
};

function IntroBio({ bio }: { bio?: string }) {
  if (!bio) throw new ContentLoadError("page.intro");
  return <Markdown components={bioComponents}>{bio}</Markdown>;
}

type IntroSectionProps = {
  // Markdown from the "page.intro" doc.
  bio?: string;
};

export function IntroSection({ bio }: IntroSectionProps) {
  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="grid scroll-mt-6 items-center gap-9 py-12 sm:pt-15 lg:grid-cols-[minmax(0,1fr)_286px] lg:gap-18 lg:pb-13"
    >
      <div>
        <SectionLabel number="01">Frontend software developer</SectionLabel>
        <h1
          id="intro-title"
          className="mt-4 max-w-[800px] text-[clamp(2.8rem,5.2vw,4.75rem)] leading-[.99] font-bold tracking-[-.065em]"
        >
          Hi, I’m <span className="text-primary">Alastair Kitson.</span>
        </h1>
        <div className="mt-5 max-w-[62ch] space-y-3 text-base leading-[1.7] text-muted-foreground">
          <ContentErrorBoundary resetKey={bio}>
            <IntroBio bio={bio} />
          </ContentErrorBoundary>
        </div>
      </div>
      <PlayerCard />
    </section>
  );
}
