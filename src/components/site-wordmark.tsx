import Link from "next/link";

export function SiteWordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="font-brand text-xl leading-none no-underline" aria-label="Landon UX home">
      <span className="font-medium text-black">LANDON</span>{" "}
      <span className="font-light text-[rgba(92,92,92,0.83)]">UX</span>
    </Link>
  );
}
