"use client"
import { useRouter } from "next/navigation";

const handlelogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    fetch("api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: e.currentTarget.email.value,
            password: e.currentTarget.password.value,
        }),
    });
}

export default function Login() {
    const router = useRouter();
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="flex flex-col justify-center items-center h-[500px] bg-gray-500 gap-5 border-2 border-gray-300 rounded-xl p-2 w-[400px]">
            <form onSubmit={(e) => handlelogin(e)}>
                <h1 className="font-bold text-5xl mb-3 text-white">Login</h1>
                <div className="flex flex-col gap-4">
                    <input type="text" name="email" placeholder="Email" className="border-2 bg-white border-gray-300 rounded-xl p-2" />
                    <input type="password" name="password" placeholder="Password" className="border-2 bg-white border-gray-300 rounded-xl p-2" />
                    <button className="border-2 border-gray-300 rounded-xl p-2 bg-blue-500 text-white hover:-translate-y-2.5 transition-all duration-300">Login</button>
                    <button onClick={() => router.push('/register')} className="text-white cursor-pointer hover:text-gray-300 transition-all duration-300 hover:-translate-y-1 ml-auto">Register</button>
                </div>
            </form>
        </div>
        </div>
    );
}