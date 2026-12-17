import type { IconType } from "react-icons";
import { FaCodepen, FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul
      className={cn("flex items-center", className)}
      aria-label="Social profiles"
    >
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
  );
}
