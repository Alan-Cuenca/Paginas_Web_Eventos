export default function Horneadas({ titulo, horneadas, nota }) {
  return (
    <div className="rounded-tarjeta bg-campo p-5 text-tinta">
      <h3 className="font-display text-2xl font-titulo">{titulo}</h3>
      <ul className="mt-3 divide-y-2 divide-dashed divide-superficie">
        {horneadas.map((h) => (
          <li key={h.hora} className="flex items-baseline gap-4 py-3">
            <span className="font-display text-2xl tabular-nums">{h.hora}</span>
            <span>{h.que}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-sm text-tinta-suave">{nota}</p>
    </div>
  );
}
