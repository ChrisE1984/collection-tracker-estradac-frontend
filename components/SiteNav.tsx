"use client"
import { Badge } from "./ui/badge"
import { useBox } from "@/context/BoxContext"
import NavLink from "./NavLink"


const SiteNav = () => {
    const {items} = useBox();

  return (
   <nav className="flex items-center gap-4 border-b border-zinc-200 px-8 py-4">
    <NavLink href="/">Collection</NavLink>
    <NavLink href="/addcomic">Add Comic</NavLink>
   </nav>
  )
}

export default SiteNav