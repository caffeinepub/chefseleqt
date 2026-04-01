interface CheckeredBorderProps {
  color1: string;
  color2: string;
  size?: number;
  className?: string;
  children: React.ReactNode;
}

export function CheckeredBorder({
  color1,
  color2,
  size = 12,
  className = "",
  children,
}: CheckeredBorderProps) {
  const pattern = `repeating-conic-gradient(${color1} 0% 25%, ${color2} 0% 50%) 0 0 / ${size * 2}px ${size * 2}px`;
  return (
    <div
      className={`relative ${className}`}
      style={{ padding: size, background: pattern, borderRadius: "12px" }}
    >
      <div style={{ borderRadius: "6px", overflow: "hidden", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

export function CheckeredStrip({
  color1,
  color2,
  height = 8,
  className = "",
}: { color1: string; color2: string; height?: number; className?: string }) {
  const pattern = `repeating-conic-gradient(${color1} 0% 25%, ${color2} 0% 50%) 0 0 / ${height * 2}px ${height * 2}px`;
  return <div className={className} style={{ height, background: pattern }} />;
}
