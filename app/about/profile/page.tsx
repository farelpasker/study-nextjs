"use client";

import { useState } from "react";

export default function Profile() {
    const [state, setState] = useState(0);
    return (
        <div className="flex justify-center items-center h-screen flex-col">
            <h1 className="font-bold text-3xl">Mari berhitung {state}</h1>
            <button onClick={() => setState(state + 1)} className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-400 transition duration-300 cursor-pointer transform-gpu">Tambah</button>
            <h1 className="font-bold text-5xl">Profile</h1>
        </div>
    );
}