export function Input({ label, ...props }: any) {
  return (
    <label style={{ display:"grid", gap:6 }}>
      <span style={{ fontSize:14, opacity:0.8 }}>{label}</span>
      <input {...props} />
    </label>
  );
}

