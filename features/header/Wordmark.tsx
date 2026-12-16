import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="100"
      height="28"
      viewBox="0 0 100 28"
      fill="currentColor"
      className={cn("block", className)}
    >
      <path
        fillRule="evenodd"
        className="fill-primary"
        d="M1 23 8.45 5h5L21 23h-4.8l-1.42-3.65H7.04L5.62 23H1Zm7.4-7.2h5.02L10.9 9.4l-2.5 6.4Z"
      />
      <g transform="translate(-2 0)">
        <path
          className="fill-primary"
          d="M24 5h4.5v7.55L35.1 5h5.5l-7.35 8.3L41 23h-5.6l-6.9-8.75V23H24V5Z"
        />
        <path
          fillRule="evenodd"
          d="M44 5h7.4c5.95 0 9.6 3.53 9.6 9s-3.65 9-9.6 9H44V5Zm4.5 4v10h2.85c3.16 0 5.05-1.84 5.05-5s-1.89-5-5.05-5H48.5ZM70.6 9c4.17 0 7 2.85 7 7.18v1.13H67.4c.29 1.72 1.58 2.58 3.52 2.58 1.44 0 2.66-.47 3.75-1.42l2.25 2.64c-1.53 1.54-3.62 2.24-6.06 2.24-4.67 0-7.8-2.82-7.8-7.13C63.06 12 66.3 9 70.6 9Zm-3.17 5.62h6.04c-.24-1.56-1.35-2.37-2.9-2.37-1.6 0-2.73.8-3.14 2.37ZM79 9.35h4.52l3.22 8.96 3.28-8.96h4.4L88.83 23h-4.22L79 9.35Z"
        />
      </g>
    </svg>
  );
}
