import { NextResponse } from "next/server";

export async function GET() {
  const url = "https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=brl";
  try {
    const r = await fetch(url, { next: { revalidate: 15 } });
    const data = await r.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: "fail" }, { status: 500 });
  }
}

