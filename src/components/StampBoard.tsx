"use client";
import { useState } from "react";
const C = ["#D9A59A", "#A9B9A0", "#EBD9A0", "#B6C3D6", "#6B4F6E"];
const M = [(_: string) => "", (c: string) => `<circle cx="50" cy="50" r="30" fill="${c}"/><circle cx="50" cy="50" r="9" fill="#FFFBF4"/>`, (c: string) => `<path d="M50 14 86 50 50 86 14 50Z" fill="${c}"/><circle cx="50" cy="50" r="8" fill="#FFFBF4"/>`, (c: string) => [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="50" cy="29" rx="10" ry="19" fill="${c}" transform="rotate(${a} 50 50)"/>`).join("") + `<circle cx="50" cy="50" r="8" fill="#FFFBF4"/>`, (c: string) => `<circle cx="50" cy="50" r="30" fill="none" stroke="${c}" stroke-width="10"/>`, (c: string) => `<path d="M20 70A30 30 0 0 1 80 70Z" fill="${c}"/><path d="M20 30H80" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`];
type T = [number, number];
const start: T[] = [[1,0],[0,0],[2,2],[0,0],[0,0],[3,1],[0,0],[4,3],[2,4],[0,0],[1,2],[0,0],[0,0],[4,0],[0,0],[3,3]];
export default function StampBoard() {
  const [st, setSt] = useState<T[]>(start);
  const tap = (i: number) => setSt(st.map((s, k): T => k !== i ? s : s[0] === M.length - 1 ? [0, 0] : s[0] === 0 ? [1, Math.floor(Math.random() * C.length)] : [s[0] + 1, (s[1] + 1) % C.length]));
  return (<div className="board in"><div className="grid4" role="group" aria-label="Block print stamp board">
    {st.map((s, i) => <button key={i} type="button" className="tile" aria-label={`Tile ${i + 1}`} onClick={() => tap(i)}>{s[0] ? <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: M[s[0]](C[s[1]]) }} /> : null}</button>)}</div>
    <p>Tap a tile to stamp it. Keep tapping to change the block.</p>
    <div className="tools"><button className="btn" type="button" onClick={() => setSt(st.map((): T => [1 + Math.floor(Math.random() * (M.length - 1)), Math.floor(Math.random() * C.length)]))}>Shuffle</button><button className="btn" type="button" onClick={() => setSt(st.map((): T => [0, 0]))}>Clear</button></div></div>);
}
