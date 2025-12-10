"use client";

import { useEffect, useState } from "react";
import { fetchUSDT } from "@/lib/fetchPrice";
import { brl } from "@/lib/format";
import { Input } from "@/components/Input";
import { Card } from "@/components/Card";
import { CopyButton } from "@/components/CopyButton";

export default function Home() {
  const [price, setPrice] = useState<number>(0);
  const [spread, setSpread] = useState("0.75");

  useEffect(() => {
    fetchUSDT().then(setPrice);
    const interval = setInterval(() => fetchUSDT().then(setPrice), 15000);
    return () => clearInterval(interval);
  }, []);

  const spreadNum = Number(spread) / 100;
  const final = price * (1 + spreadNum);

  return (
    <main style={{ maxWidth:480, margin:"0 auto", display:"grid", gap:28 }}>
      
      {/* LOGO */}
      <div style={{ textAlign:"center", marginTop:20 }}>
        <div style={{
          fontSize:36,
          fontWeight:700,
          color:"var(--accent)"
        }}>
          CODNODO
        </div>
        <p style={{ fontSize:14, opacity:0.6, marginTop:8 }}>
          Conversor USDT → BRL com spread
        </p>
      </div>

      {/* INPUTS */}
      <Input label="Cotação atual (USDT → BRL)" value={price} disabled />

      <Input
        label="Spread (%)"
        value={spread}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSpread(e.target.value)}
      />

      {/* RESULTADO */}
      <Card>
        <div style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}>
          
          <div>
            <span style={{ fontSize:13, opacity:0.7 }}>USDT com spread</span>
            <div
              style={{
                fontSize:28,
                fontWeight:700,
                color:"var(--accent)",
                marginTop:4,
                transition:"0.25s"
              }}
            >
              {brl(final)}
            </div>
          </div>
          <CopyButton text={brl(final)} />
        </div>
      </Card>

      <p style={{ opacity:0.4, fontSize:12, textAlign:"center" }}>
        Atualização automática a cada 15s • Powered by CoinGecko
      </p>
    </main>
  );
}

