export function Keycap({ label }: { label: string }) {
  const width = label.length > 1 ? 66 : 56;
  const top = `M7 3H${width - 13}L${width - 8} 8V26L${width - 12} 30H7L3 26V8Z`;

  return (
    <kbd className="relative inline-flex shrink-0 align-middle transition-transform group-active:translate-y-[3px]">
      <svg
        aria-hidden="true"
        width={width}
        height="60"
        viewBox={`0 0 ${width} 53`}
        fill="none"
      >
        <path
          d={`M2 42H${width - 2}V47L${width - 7} 52H7L2 47Z`}
          className="fill-keycap-base"
        />
        <path
          d={`M3 8L7 3H${width - 13}L${width - 8} 8L${width - 2} 24V42L${width - 7} 48H7L2 42V24Z`}
          strokeWidth="2"
          strokeLinejoin="round"
          className="fill-keycap-body stroke-keycap-edge"
        />
        <path
          d={`M3 26L7 30H${width - 12}L${width - 7} 48H7L2 42Z`}
          className="fill-keycap-side"
        />
        <path
          d={`M2 42L7 44H${width - 8}L${width - 2} 38V42L${width - 7} 48H7Z`}
          className="fill-keycap-shade"
        />
        <path
          d={top}
          strokeWidth="1.5"
          strokeLinejoin="round"
          className="fill-keycap-top stroke-keycap-ink transition-colors group-hover:fill-keycap-top-hover"
        />
        <path
          d={`M5 18V9L8 6H${width - 14}M8 28H${width - 13}L${width - 10} 25V11`}
          strokeWidth="1.5"
          className="stroke-keycap-shine"
        />
        <path
          d={`M8 33H${width - 13}`}
          strokeWidth="1.5"
          className="stroke-keycap-rim"
        />
      </svg>
      <span className="absolute top-[7px] right-[5px] left-0 grid h-[27px] place-items-center font-mono text-sm leading-none font-medium text-keycap-ink">
        {label}
      </span>
    </kbd>
  );
}
