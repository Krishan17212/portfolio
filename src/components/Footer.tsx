import { PROFILE } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-11 text-center text-[13px] text-muted">
      © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js, TypeScript, Tailwind and Motion
    </footer>
  );
}
