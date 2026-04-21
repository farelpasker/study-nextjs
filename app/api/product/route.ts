import { NextRequest, NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const id = searchParams.get("id");
    console.log("search:", search, "id:", id);
    const data = [
        {
            id: 1,
            name: "Product 1",
            price: 10000,
            description: "Ini adalah product 1",
        },
        {
            id: 2,
            name: "Product 2",
            price: 20000,
            description: "Ini adalah product 2",
        },
        {
            id: 3,
            name: "Product 3",
            price: 30000,
            description: "Ini adalah product 3",
        },
    ];
    const filterData = data.filter((item) => {
        const matchSearch = search 
        ? item.name.toLowerCase().includes(search.toLowerCase())
        : true;
        const matchId = id 
        ? item.id === Number(id)
        : true;
        
        return matchSearch && matchId;
    });

    if (filterData.length === 0) {
        return NextResponse.json({ message: "Data tidak ditemukan", data: [], status: 404 });
    }

    return NextResponse.json({ data: filterData, message: "Ini adalah API Product", status: 200 });
}