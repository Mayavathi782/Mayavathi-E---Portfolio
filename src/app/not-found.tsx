import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/lib/navigation";
import { MayaLogo } from "@/components/common/MayaLogo";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#090909] px-6 text-center">
      <MayaLogo size="lg" withWordmark />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#E50914]">
        404 · Page Unavailable
      </p>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl text-white">
        Lost Your Way?
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#B3B3B3]">
        The requested route could not be found in Maya&apos;s portfolio.
      </p>
      <Link
        href={ROUTES.HOME}
        className="mt-8 inline-flex items-center gap-2 rounded-sm bg-[#E50914] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#f40612]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
