type IconName = "download" | "mail" | "github" | "linkedin" | "arrow" | "down" | "menu" | "close" | "code" | "layers" | "terminal" | "pin" | "external" | "folder" | "check";
const paths: Record<IconName, React.ReactNode> = {
  download: <><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 16v5h16v-5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  github: <path d="M9 19c-4 1-4-2-6-3m12 6v-4a4 4 0 0 0-1-3c4-.4 7-2 7-7a6 6 0 0 0-2-4 6 6 0 0 0 0-4s-2 0-5 2a16 16 0 0 0-6 0C5 0 3 0 3 0a6 6 0 0 0 0 4 6 6 0 0 0-2 4c0 5 3 6.6 7 7a4 4 0 0 0-1 3v4" transform="translate(1 2) scale(.9)"/>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10v.1M12 17v-7m0 3c0-4 5-4 5 0v4"/></>,
  arrow: <><path d="M5 19 19 5M8 5h11v11"/></>,
  external: <><path d="M13 5h6v6m0-6-9 9"/><path d="M11 5H5v14h14v-6"/></>,
  down: <><path d="M12 4v15m-6-6 6 6 6-6"/></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h18"/></>,
  close: <><path d="m6 6 12 12M18 6 6 18"/></>,
  code: <><path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5"/></>,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 1h5"/></>,
  pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/></>,
  folder: <path d="M3 6h7l2 3h9v11H3z"/>,
  check: <path d="m4 12 5 5L20 6"/>,
};
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}
