import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SocialLinks } from "@/features/shared/SocialLinks";

const CREDITS = [
  {
    label: "Character sprite",
    name: "Sheep",
    href: "https://opengameart.org/content/alternate-lpc-character-sprites-george",
  },
  {
    label: "Textures",
    name: "Potato blanket",
    href: "https://potato-blanket.itch.io/halcyon-town-gbc-style",
  },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-[1200px] px-5 text-sm text-muted-foreground sm:px-8 lg:px-10">
        <section aria-labelledby="credits-title" className="py-10">
          <h2
            id="credits-title"
            className="font-mono font-medium tracking-[.13em] text-foreground uppercase"
          >
            Game Assets Credits
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-7">
            {CREDITS.map(({ label, name, href }) => (
              <li key={label} className="flex items-center gap-2">
                <span>{label}:</span>
                <Button
                  asChild
                  variant="link"
                  className="min-h-11 px-0 font-normal underline decoration-primary/50 underline-offset-4 hover:decoration-primary"
                >
                  <a href={href} target="_blank" rel="noreferrer">
                    {name}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </section>
        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-x-4 py-6 font-mono">
          <span>
            Alastair Kitson <span className="text-primary">/</span> Frontend
            developer
          </span>
          <div className="flex flex-wrap items-center gap-x-2">
            <SocialLinks />
            <Button
              asChild
              variant="ghost"
              className="min-h-11 px-2 font-normal text-muted-foreground hover:bg-transparent hover:text-primary"
            >
              <a href="#intro">Back to intro ↑</a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
