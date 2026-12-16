"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavLinkProps{
    href: string;
    children: React.ReactNode;
}

const NavLink = ({href, children}: NavLinkProps) => {
    const pathname = usePathname();
    const isActive =pathname === href;
  return (
    <Link href={href} className={isActive?  "text-zinc-900 font-bold" : "text-zinc-500"}>{children}</Link>
  )
}

export default NavLink