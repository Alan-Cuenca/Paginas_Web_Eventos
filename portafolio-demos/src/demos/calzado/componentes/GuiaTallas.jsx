import { comoMedir, guiaTallas } from '../datos';

const centimetros = new Intl.NumberFormat('es-EC', { minimumFractionDigits: 1 });

export default function GuiaTallas() {
  return (
    <section id="guia-tallas" aria-labelledby="titulo-guia" className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <h2 id="titulo-guia" className="font-display text-5xl font-bold text-balance">
        Guía de tallas
      </h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-display text-3xl font-semibold">Cómo medir tu pie</h3>
          <ol className="mt-4 max-w-prose list-decimal space-y-2 pl-6">
            {comoMedir.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl bg-superficie p-4 text-sm">
            Medidas referenciales de ejemplo: cada modelo puede variar. Si dudas, consúltanos antes de pedir.
          </p>
        </div>

        <div className="space-y-2">
          {guiaTallas.map((g) => (
            <details key={g.grupo} className="rounded-2xl bg-superficie px-4">
              <summary className="min-h-12 cursor-pointer py-3 font-semibold">
                Tallas de {g.grupo.toLowerCase()}
              </summary>
              <table className="mb-4 w-full text-left tabular-nums">
                <caption className="sr-only">Largo del pie según la talla, {g.grupo.toLowerCase()}</caption>
                <thead>
                  <tr className="border-b border-borde">
                    <th scope="col" className="py-2">Talla</th>
                    <th scope="col" className="py-2 text-right">Largo del pie (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {g.filas.map(([talla, cm]) => (
                    <tr key={talla} className="border-b border-white">
                      <th scope="row" className="py-2 font-semibold">{talla}</th>
                      <td className="py-2 text-right">{centimetros.format(cm)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
