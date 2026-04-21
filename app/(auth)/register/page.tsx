import Link from "next/link";

export default function Register() {
    return (
        <div className="flex justify-center items-center h-screen">
            <div className="flex flex-col justify-center items-center h-[500px] bg-gray-500 gap-5 border-2 border-gray-300 rounded-xl p-2 w-[400px]">
            <h1 className="font-bold text-5xl mb-3 text-white">Register</h1>
            <div className="flex flex-col gap-4">
                <input type="text" placeholder="Username" className="border-2 bg-white border-gray-300 rounded-xl p-2" />
                <input type="text" placeholder="Email" className="border-2 bg-white border-gray-300 rounded-xl p-2" />
                <input type="password" placeholder="Password" className="border-2 bg-white border-gray-300 rounded-xl p-2" />
                <button className="border-2 border-gray-300 rounded-xl p-2 bg-blue-500 text-white hover:-translate-y-2.5 transition-all duration-300">Sign up account</button>
                <div className="flex justify-center items-center gap-2">
                    <p className="text-white">Already have an account?</p>
                    <Link href="/login" className="text-white cursor-pointer hover:text-gray-300 transition-all duration-300 hover:-translate-y-1 ml-auto">Login</Link>
                </div>
            </div>
        </div>
        </div>
    );
}