"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DocumentTextIcon } from "@heroicons/react/24/outline";

const abas = [
  { name: "Documentos", href: "/area-do-cliente/documentos", icon: DocumentTextIcon },
];

export function ClienteNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Área do cliente" className="flex gap-2 overflow-x-auto lg:flex-col">
      {abas.map(({ name, href, icon: Icon }) => {
        const active = pathname === href || pathname?.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition ${
              active
                ? "text-white bg-custom1"
                : "text-gray-700 hover:bg-custom1/10 hover:text-custom1 dark:text-gray-300"
            }`}
          >
            <Icon className="w-5 h-5" />
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
