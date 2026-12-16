import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";
import { ClienteNav } from "./ClienteNav";

export const metadata: Metadata = {
  title: "Área do Cliente | ArtSystem",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AreaDoClienteLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const session = await verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
  if (!session) redirect("/login?next=/area-do-cliente");

  return (
    <div className="min-h-screen px-6 pt-40 pb-24 lg:pt-52 bg-cover bg-[url('/img/backgroundLight.webp')] dark:bg-[url('/img/backgroundDark.webp')]">
      <div className="max-w-6xl mx-auto">
        <p className="text-sm font-bold tracking-wider uppercase text-custom1">Área do Cliente</p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900 lg:text-4xl dark:text-white">
          Olá, {session.user}
        </h1>

        <div className="flex flex-col gap-6 mt-10 lg:flex-row lg:items-start">
          <aside className="p-3 bg-white border shadow-sm rounded-2xl border-zinc-100 lg:w-60 lg:shrink-0 lg:sticky lg:top-28 dark:border-zinc-700 dark:bg-[#171717]">
            <ClienteNav />
          </aside>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
