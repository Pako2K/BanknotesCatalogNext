export type IconName =
  | "banknote"
  | "chevronDown"
  | "chevronUp"
  | "collection"
  | "currency"
  | "denomination"
  | "filter"
  | "globe"
  | "lock"
  | "login"
  | "search"
  | "year";

type IconProps = {
  name: IconName;
  size?: number;
};

export function Icon({ name, size = 24 }: IconProps) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "banknote":
      return (
        <svg {...commonProps}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="12" cy="12" r="3.2" />
          <path d="M6 9h.01M18 15h.01" />
        </svg>
      );
    case "chevronDown":
      return (
        <svg {...commonProps}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "chevronUp":
      return (
        <svg {...commonProps}>
          <path d="m18 15-6-6-6 6" />
        </svg>
      );
    case "filter":
      return (
        <svg {...commonProps}>
          <line x1="4" y1="21" x2="4" y2="14" />
          <line x1="4" y1="10" x2="4" y2="3" />
          <line x1="12" y1="21" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="3" />
          <line x1="20" y1="21" x2="20" y2="16" />
          <line x1="20" y1="12" x2="20" y2="3" />
          <line x1="1" y1="14" x2="7" y2="14" />
          <line x1="9" y1="8" x2="15" y2="8" />
          <line x1="17" y1="16" x2="23" y2="16" />
        </svg>
      );
    case "collection":
      return (
        <svg {...commonProps}>
          <path d="M4 7.5h16M6 3.5h12l2 4v13H4v-13l2-4Z" />
          <path d="M8 12h8M8 16h5" />
        </svg>
      );
    case "currency":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.2 8.4c-.8-.7-1.8-1-3-1-1.7 0-3 .8-3 2.1 0 3.2 6 1.5 6 4.8 0 1.4-1.3 2.3-3.2 2.3-1.3 0-2.5-.4-3.4-1.2M12 5.5v13" />
        </svg>
      );
    case "denomination":
      return (
        <svg {...commonProps}>
          <path d="M5 4h14v16H5z" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "globe":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3c2.2 2.4 3.4 5.4 3.4 9S14.2 18.6 12 21c-2.2-2.4-3.4-5.4-3.4-9S9.8 5.4 12 3Z" />
        </svg>
      );
    case "lock":
      return (
        <svg {...commonProps}>
          <rect x="5" y="10" width="14" height="11" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
        </svg>
      );
    case "login":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="7.5" r="4.25" />
          <path d="M2.75 20.25v-1.25C2.75 16.05 6.89 13.75 12 13.75s9.25 2.3 9.25 5.25v1.25" />
        </svg>
      );
    case "search":
      return (
        <svg {...commonProps}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      );
    case "year":
      return (
        <svg {...commonProps}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M7 3v4M17 3v4M3 10h18" />
          <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
      );
  }
}
