export type IconName =
  | "banknote"
  | "chevronDown"
  | "chevronUp"
  | "collection"
  | "currency"
  | "denomination"
  | "globe"
  | "home"
  | "lock"
  | "login"
  | "filter"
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
          <line x1="5" y1="20" x2="5" y2="15" />
          <line x1="5" y1="11" x2="5" y2="4" />
          <line x1="12" y1="20" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="4" />
          <line x1="19" y1="20" x2="19" y2="16" />
          <line x1="19" y1="13" x2="19" y2="4" />
          <line x1="3" y1="14" x2="7" y2="14" />
          <line x1="10" y1="8" x2="14" y2="8" />
          <line x1="17" y1="16" x2="21" y2="16" />
        </svg>
      );
    case "collection":
      return (
        <svg {...commonProps}>
          <rect x="3" y="4" width="19" height="16" rx="2" />
          <path d="M19 12l-3.5-2L12 12V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v8z" />
        </svg>
      );
    case "currency":
      return (
        <svg {...commonProps}>
          <circle cx="8" cy="8" r="6" />
          <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
          <path d="M7 6h1v4" />
          <path d="m16.71 13.88.7.71-2.82 2.82" />
        </svg>
      );
    case "denomination":
      return (
        <svg {...commonProps}>
          <rect width="20" height="12" x="2" y="6" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case "globe":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3c2.2 2.4 3.4 5.4 3.4 9S14.2 18.6 12 21c-2.2-2.4-3.4-5.4-3.4-9S9.8 5.4 12 3Z" />
        </svg>
      );
    case "home":
      return (
        <svg {...commonProps}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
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
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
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
