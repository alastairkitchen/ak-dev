"use client";
import type { IconType } from "react-icons";
import { FaCodepen, FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { useLocationHash } from "./useLocationHash";
import { Wordmark } from "./Wordmark";

type Section = "intro" | "cv";

const NAV_LINKS: { id: Section; label: string }[] = [
  { id: "intro", label: "Intro" },
  { id: "cv", label: "CV" },
];

const SOCIAL_LINKS: { name: string; href: string; Icon: IconType }[] = [
  {
    name: "GitHub",
    href: "https://github.com/alastairkitchen",
    Icon: FaGithub,
  },
  {
    name: "CodePen",
    href: "https://codepen.io/alastair_kitchen",
    Icon: FaCodepen,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/alastair-kitson-276b81150",
    Icon: FaLinkedin,
  },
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

          <ul className="flex items-center" aria-label="Social profiles">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <li key={name}>
                <Button
                  asChild
                  variant="ghost"
                  size="icon"
                  className="size-11 text-muted-foreground hover:text-primary"
                >
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${name} (opens in a new tab)`}
                    title={`Find me on ${name}`}
                  >
                    <Icon className="size-[18px]" />
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
