import Link from "next/link";

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <h1 className="text-4xl font-semibold tracking-tight">
        Landing page demos
      </h1>
      <p className="mt-6 text-lg">
        <Link href="/cafe" className="underline underline-offset-4">
          Kestle, a neighborhood café
        </Link>
      </p>
    </main>
  );
}
