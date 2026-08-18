type ServiceId = "plumbing" | "heating" | "heatpump" | "electrical" | "repair";

const icons: Record<ServiceId, { label: string; path: string }> = {
  plumbing: {
    label: "Plumbing",
    path: "M12 3v6m0 6v6M8 9h8M8 15h8M5 9V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2M5 15v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2",
  },
  heating: {
    label: "Heating",
    path: "M12 3c2 4 6 6 6 10a6 6 0 1 1-12 0c0-4 4-6 6-10z",
  },
  heatpump: {
    label: "Heat Pumps",
    path: "M4 10h16M4 14h16M8 6v12M16 6v12M6 8l-2 4 2 4M18 8l2 4-2 4",
  },
  electrical: {
    label: "Electrical",
    path: "M13 2 6 13h6l-1 9 8-13h-6l0-7z",
  },
  repair: {
    label: "Repairs & Maintenance",
    path: "M14.7 6.3a5 5 0 0 0-7.1 7.1L4 17l3 3 3.6-3.6a5 5 0 0 0 7.1-7.1L16 11l-3-3 1.7-1.7z",
  },
};

type ServiceIconProps = {
  name: ServiceId;
  className?: string;
};

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const icon = icons[name];

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <title>{icon.label}</title>
      <path d={icon.path} />
    </svg>
  );
}
