import Link from "next/link";

export default function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="wordmark" aria-label="Lamont Digital — home" onClick={onClick}>
      Lamont <span className="accent">Digital</span>
    </Link>
  );
}
