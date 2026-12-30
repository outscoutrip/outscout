import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth-form";

export const metadata: Metadata = {
  title: "Admin sign in",
  description: "Sign in to the Outscout administration workspace.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-[100svh] flex-1 overflow-hidden bg-background lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <section className="order-2 flex min-h-[calc(100svh-14rem)] flex-col px-6 sm:px-10 lg:order-1 lg:min-h-[100svh] lg:px-14 xl:px-20">
        <header className="flex h-20 shrink-0 items-center justify-between">
          <Link href="/" aria-label="Outscout home" className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <Image
              src="/brand/logos/logo-horizontal-dark.svg"
              alt="Outscout"
              width={132}
              height={34}
              priority
              className="h-8 w-auto dark:hidden"
            />
            <Image
              src="/brand/logos/logo-horizontal-light.svg"
              alt=""
              width={132}
              height={34}
              priority
              className="hidden h-8 w-auto dark:block"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back to Outscout</span>
            <span className="sm:hidden">Back</span>
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8 sm:py-12">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-sm font-semibold text-primary">
            <ShieldCheck className="size-4" aria-hidden="true" />
            Staff workspace
          </div>
          <Suspense
            fallback={
              <p role="status" className="text-sm text-muted-foreground">
                Opening admin sign in…
              </p>
            }
          >
            <AuthForm mode="login" returnPath="/admin" audience="admin" />
          </Suspense>
          <p className="mt-6 text-xs leading-5 text-muted-foreground">
            Access is limited to authorized Outscout staff accounts.
          </p>
        </div>
      </section>

      <aside className="relative order-1 min-h-56 overflow-hidden bg-[#243d33] lg:order-2 lg:min-h-[100svh]">
        <Image
          src="/experience/trip.jpg"
          alt="A quiet mountain road winding through a forest at sunrise"
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#15251f]/75 lg:bg-gradient-to-t lg:from-[#15251f]/85 lg:via-[#15251f]/10 lg:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-12 xl:p-16">
          <div className="max-w-xl text-white">
            <p className="mb-3 text-sm font-semibold text-white/80">Outscout operations</p>
            <h2 className="max-w-lg text-3xl font-bold leading-[1.08] tracking-[-0.04em] sm:text-4xl lg:text-5xl xl:text-6xl">
              Make more room for great plans.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-white/80 sm:text-base">
              A clear view of the people, places, and plans growing across Outscout.
            </p>
          </div>
        </div>
        <div className="absolute right-6 top-6 hidden rounded-full border border-white/25 bg-black/10 px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm lg:block">
          Discover places. Make plans. Bring people together.
        </div>
      </aside>
    </main>
  );
}
