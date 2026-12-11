import Image from "next/image";
import { cn } from "@/lib/cn";
import { BLUR } from "@/data/blur";
import type { Project } from "@/data/portfolio";

const ProjectMedia = ({
  project: p,
  sizes,
  className,
}: {
  project: Project;
  sizes: string;
  className?: string;
}) => {
  if (!p.image) {
    return (
      <div
        className={cn(
          "relative grid h-full w-full place-items-center bg-surface-2",
          className,
        )}
        style={{
          background:
            "radial-gradient(60% 80% at 20% 20%, #7c3aed55, transparent), radial-gradient(60% 80% at 90% 90%, #0ea5e955, transparent)",
        }}
      >
        {p.status && (
          <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[11px] text-amber-200">
            {p.status}
          </span>
        )}
        <span className="text-[clamp(28px,4vw,44px)] font-bold tracking-[-0.03em]">
          {p.name}
        </span>
      </div>
    );
  }
  const img = "h-full w-full object-cover object-top";
  // Blurred preview while the screenshot loads
  const blur = (src: string) =>
    BLUR[src] ? { placeholder: "blur" as const, blurDataURL: BLUR[src] } : {};
  return (
    <>
      <Image
        src={p.image}
        alt={`${p.name} screenshot`}
        fill
        sizes={sizes}
        {...blur(p.image)}
        className={cn(img, p.imageDark && "dark:hidden", className)}
      />
      {p.imageDark && (
        <Image
          src={p.imageDark}
          alt={`${p.name} screenshot`}
          fill
          sizes={sizes}
          {...blur(p.imageDark)}
          className={cn(img, "hidden dark:block", className)}
        />
      )}
      {p.imageNote && (
        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          {p.imageNote}
        </span>
      )}
    </>
  );
};

export default ProjectMedia;
