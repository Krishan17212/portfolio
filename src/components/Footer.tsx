import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const Footer = () => {
  return (
    <footer className="py-11 text-center text-[13px] text-muted">
      © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js,
      TypeScript, Tailwind and Motion ·{" "}
      <Link href="/uses" className="underline-offset-4 hover:underline">
        Uses
      </Link>
    </footer>
  );
};

export default Footer;
