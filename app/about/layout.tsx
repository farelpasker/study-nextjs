export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <nav className="fixed left-0 top-10 z-10 h-screen w-60 bg-gray-800">
                <ul className="mx-4 mt-3.5 flex flex-col gap-2 justify-center items-center">
                    <li className="text-white cursor-pointer hover:bg-gray-700 w-14 text-center rounded-2xl">Home</li>
                    <li className="text-white cursor-pointer hover:bg-gray-700 w-14 text-center rounded-2xl">About</li>
                    <li className="text-white cursor-pointer hover:bg-gray-700 w-14 text-center rounded-2xl">Profile</li>
                </ul>
            </nav>
            {children}
        </>
    );
}