"use client"
import Navbar from "./navbar";
import { usePathname } from "next/navigation";
const NavbarDelete = ["/login", "/register"];

export default function NavbarWrapper() {
    const pathname = usePathname();
    return (
        <>
            {NavbarDelete.includes(pathname) ? null : <Navbar />}
        </>
    );
}