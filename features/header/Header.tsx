"use client";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { SocialLinks } from "@/features/shared/SocialLinks";
import { useLocationHash } from "./useLocationHash";
import { Wordmark } from "./Wordmark";

type Section = "intro" | "cv";

const NAV_LINKS: { id: Section; label: string }[] = [
  { id: "intro", label: "Intro" },
  { id: "cv", label: "CV" },
];

export function Header() {
  const hash = useLocationHash();
  const current: Section = hash === "cv" ? "cv" : "intro";

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex min-h-18 max-w-[1200px] flex-wrap items-center justify-between gap-x-4 px-5 sm:px-8 lg:px-10">
        <a
          href="#intro"
          aria-label="AKDev, intro"
          className="inline-flex min-h-11 items-center rounded-md text-foreground transition-colors hover:text-primary"
        >
          <Wordmark />
        </a>

        <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5">
          <NavigationMenu viewport={false} aria-label="Main navigation">
            <NavigationMenuList className="gap-1 sm:gap-2">
              {NAV_LINKS.map(({ id, label }) => (
                <NavigationMenuItem key={id}>
                  <NavigationMenuLink
                    asChild
                    active={current === id}
                    className="min-h-11 min-w-11 items-center justify-center px-2.5 font-semibold text-muted-foreground data-[active=true]:bg-transparent data-[active=true]:text-primary"
                  >
                    <a
                      href={`#${id}`}
                      aria-current={current === id ? "location" : undefined}
                    >
                      {label}
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Separator
            orientation="vertical"
            className="data-[orientation=vertical]:h-5 max-[380px]:hidden"
          />

          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
