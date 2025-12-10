export function Card({ children }: any) {
  return (
    <div style={{
      background:"var(--card)",
      border:"1px solid var(--border)",
      padding:"20px",
      borderRadius:12,
      backdropFilter:"blur(6px)"
    }}>
      {children}
    </div>
  );
}

