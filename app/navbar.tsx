"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    return (
        <nav className="flex bg-gray-800 py-2 px-5">
            <h1 className="text-white">Navbar</h1>
            <ul className="flex ml-6">
                <Link href="/" >
                    <li className={`mr-6 ${pathname === "/" ? "text-white border-b-2 border-white" : "text-white"} cursor-pointer`}>Home</li>
                </Link>
                <Link href="/about" >
                    <li className={`mr-6 ${pathname === "/about" ? "text-white border-b-2 border-white" : "text-white"} cursor-pointer`}>About</li>
                </Link>
                <Link href="/about/profile" >
                    <li className={`mr-6 ${pathname === "/about/profile" ? "text-white border-b-2 border-white" : "text-white"} cursor-pointer`}>Profile</li>
                </Link>
            </ul>
            <button onClick={() => router.push("/login")} className="ml-auto border-2 bg-blue-500 rounded-xl w-[80px] box-border transition-all duration-300 hover:bg-blue-400 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-white cursor-pointer text-center font-bold text-lg">Login</h3>
            </button>
        </nav>
    );
}