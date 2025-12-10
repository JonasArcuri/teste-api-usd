export async function fetchUSDT() {
  const r = await fetch("/api/price");
  const data = await r.json();
  return data.tether.brl;
}

