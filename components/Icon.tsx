import { ICONS, type IconName } from "@/lib/icons";

/** Lucide line icon. Size comes from CSS; colour follows the text. */
export function Icon({ name, className }: { name: IconName | string; className?: string }) {
  const paths = ICONS[name as IconName] ?? "";
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: paths }}
    />
  );
}
