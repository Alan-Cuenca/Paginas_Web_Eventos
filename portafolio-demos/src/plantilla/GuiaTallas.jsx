import Seccion from './Seccion';

// "children" va antes de las instrucciones y las tablas.
export default function GuiaTallas({ id = 'guia-tallas', titulo = 'Guía de tallas', tono, centrado, guia, children }) {
  return (
    <Seccion id={id} titulo={titulo} intro={guia.intro} tono={tono} centrado={centrado}>
      {children && <div className="mb-8">{children}</div>}
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <h3 className="font-display text-2xl font-titulo">{guia.comoMedir.titulo}</h3>
          <ol className="mt-4 max-w-prose list-decimal space-y-2 pl-6">
            {guia.comoMedir.pasos.map((paso) => (
              <li key={paso}>{paso}</li>
            ))}
          </ol>
          <p className="mt-4 rounded-tarjeta bg-superficie p-4 text-sm">{guia.nota}</p>
        </div>
        <div className="space-y-2">
          {guia.grupos.map((g) => (
            <details key={g.grupo} className="rounded-tarjeta bg-superficie px-4">
              <summary className="min-h-12 cursor-pointer py-3 font-semibold">Tallas de {g.grupo.toLowerCase()}</summary>
              <table className="mb-4 w-full text-left tabular-nums">
                <caption className="sr-only">Medidas por talla, {g.grupo.toLowerCase()}</caption>
                <thead>
                  <tr className="border-b border-borde">
                    {g.columnas.map((c) => (
                      <th key={c} scope="col" className="py-2 not-first:text-right">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.filas.map(([talla, ...medidas]) => (
                    <tr key={talla} className="border-b border-campo">
                      <th scope="row" className="py-2 font-semibold">
                        {talla}
                      </th>
                      {medidas.map((m, i) => (
                        <td key={g.columnas[i + 1]} className="py-2 text-right">
                          {m}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      </div>
    </Seccion>
  );
}
