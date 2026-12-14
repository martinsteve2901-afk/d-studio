const bm = [(c: string) => `<circle cx="15" cy="15" r="11" fill="${c}"/><circle cx="15" cy="15" r="3.5" fill="#FFFBF4"/>`, (c: string) => `<path d="M15 3 27 15 15 27 3 15Z" fill="${c}"/>`, (c: string) => [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="15" cy="8.5" rx="3.6" ry="6.5" fill="${c}" transform="rotate(${a} 15 15)"/>`).join(""), (c: string) => `<circle cx="15" cy="15" r="10" fill="none" stroke="${c}" stroke-width="5"/>`];
const bc = ["#D9A59A", "#A9B9A0", "#EBD9A0", "#B6C3D6", "#8A3F5B"];
export default function Brk({ label, i = 0 }: { label: string; i?: number }) {
  const g = (k: number) => <svg viewBox="0 0 30 30" aria-hidden="true" dangerouslySetInnerHTML={{ __html: bm[(i + k) % 4](bc[(i + k) % 5]) }} />;
  return <div className="brk" role="presentation">{g(0)}<span>{label}</span>{g(1)}</div>;
}
