'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    isActive ? (
      <span        
        className="flex items-center gap-1 px-3 py-2 rounded-md bg-white/10 text-white font-medium"
        aria-current="page"
      >
        {children}
      </span>
    ) : (
      <Link        
        href={href}
        className="flex items-center gap-1 px-3 py-2 rounded-md text-neutral-300 hover:bg-white/5 transition"
      >
         {children}
      </Link>
    )
  )
}
