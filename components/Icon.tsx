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

export function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill="#101113" />
      <path d="M20 7.5l2.9 7.1 7.6.6-5.8 4.9 1.8 7.4L20 23.6l-6.5 3.9 1.8-7.4-5.8-4.9 7.6-.6z" fill="#B78B42" />
    </svg>
  );
}
