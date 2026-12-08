import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="top"
      className="mx-auto grid min-h-[80vh] max-w-site place-items-center px-4 outline-none sm:px-6"
    >
      <div className="glass max-w-md p-10 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="text-grad mt-3 text-6xl font-bold">Lost?</h1>
        <p className="mt-4 text-muted">
          This page doesn&apos;t exist, or it moved. Head back home and pick up
          from there.
        </p>
        <Link href="/" className="btn-primary mt-7">
          Back to home
        </Link>
      </div>
    </main>
  );
}
