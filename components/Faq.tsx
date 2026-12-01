import { FAQ } from "@/lib/data";

export default function Faq() {
  return (
    <div className="faq">
      {FAQ.map((f) => (
        <details key={f.q} name="faq" data-reveal>
          <summary><span>{f.q}</span><i aria-hidden /></summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
