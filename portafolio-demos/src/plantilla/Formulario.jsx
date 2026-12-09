import BotonWhatsApp from './BotonWhatsApp';
import Opcion from './Opcion';
import SelectorFranjas from './SelectorFranjas';
import { estaCerrado, fechaLarga, fechaMinima } from './utils/fechas';
import { lecturaFranja } from './utils/franjas';
import { formatoPrecio } from './utils/formato';
import { opcionesDeCampo } from './utils/useFormulario';

const estiloCampo = 'w-full border border-borde bg-campo px-4 text-base text-tinta';
const estiloLinea = `${estiloCampo} min-h-12 rounded-control`;

const esNumeroValido = (campo, valor) => {
  const n = Number(valor);
  return valor !== '' && Number.isInteger(n) && n >= campo.min && n <= campo.max;
};

// Texto de un valor para el mensaje. Devuelve '' si el campo está vacío o no es válido.
function lectura(campo, valores) {
  const valor = valores[campo.id];
  if (campo.tipo === 'casillas') {
    return opcionesDeCampo(campo, valores)
      .filter((o) => valor.includes(o.id))
      .map((o) => o.nombre)
      .join(', ');
  }
  if (campo.tipo === 'opciones' || campo.tipo === 'lista') {
    const opcion = opcionesDeCampo(campo, valores).find((o) => o.id === valor);
    return opcion?.resumen ?? opcion?.nombre ?? '';
  }
  if (campo.tipo === 'fecha') {
    const vale = valor && valor >= fechaMinima(campo.anticipacion) && !estaCerrado(campo.semana, valor);
    return vale ? fechaLarga(valor) : '';
  }
  if (campo.tipo === 'franjas') return lecturaFranja(campo, valor);
  if (campo.tipo === 'numero') return esNumeroValido(campo, valor) ? String(Number(valor)) : '';
  return valor.trim();
}

function ayudaDeError(campo, valor) {
  if (campo.tipo === 'fecha' && estaCerrado(campo.semana, valor)) return `${campo.etiqueta} (ese día está cerrado, elige otro)`;
  if (campo.tipo === 'fecha') return `${campo.etiqueta} (desde el ${fechaLarga(fechaMinima(campo.anticipacion))})`;
  if (campo.tipo === 'franjas' && valor) return `${campo.etiqueta} (${valor.includes('T') ? 'esa hora ya no está libre' : 'elige una hora'})`;
  if (campo.tipo === 'numero') return `${campo.etiqueta} (entre ${campo.min} y ${campo.max})`;
  return campo.etiqueta;
}

function Etiqueta({ campo }) {
  return (
    <>
      {campo.etiqueta}
      {!campo.requerido && <span className="font-normal"> (opcional)</span>}
    </>
  );
}

function Campo({ campo, formulario, prefijo }) {
  const { valores, cambiar } = formulario;
  const valor = valores[campo.id];
  const nombre = `${prefijo}-${campo.id}`;

  if (campo.tipo === 'opciones' || campo.tipo === 'casillas') {
    const varias = campo.tipo === 'casillas';
    const alternar = (id) => (valor.includes(id) ? valor.filter((v) => v !== id) : [...valor, id]);
    return (
      <fieldset className="min-w-0">
        <legend className="mb-2 font-semibold">
          <Etiqueta campo={campo} />
        </legend>
        <div className="flex flex-wrap gap-2">
          {opcionesDeCampo(campo, valores).map((o) => (
            <Opcion
              key={o.id}
              tipo={varias ? 'checkbox' : 'radio'}
              name={nombre}
              value={o.id}
              checked={varias ? valor.includes(o.id) : valor === o.id}
              onChange={() => cambiar(campo.id, varias ? alternar(o.id) : o.id)}
            >
              {o.hex && <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-borde" style={{ backgroundColor: o.hex }} />}
              {o.nombre}
              {o.detalle && <span className="font-normal">{o.detalle}</span>}
              {o.extra > 0 && <span className="font-normal">+{formatoPrecio(o.extra)}</span>}
            </Opcion>
          ))}
        </div>
        {campo.ayuda && <p className="mt-1 text-sm text-tinta-suave">{campo.ayuda}</p>}
      </fieldset>
    );
  }

  if (campo.tipo === 'franjas') {
    return <SelectorFranjas campo={campo} valor={valor} cambiar={(v) => cambiar(campo.id, v)} nombre={nombre} />;
  }

  const comunes = { id: nombre, name: campo.id, value: valor, onChange: (e) => cambiar(campo.id, e.target.value) };

  return (
    <div className="min-w-0">
      <label htmlFor={nombre} className="mb-2 block font-semibold">
        <Etiqueta campo={campo} />
      </label>
      {campo.tipo === 'lista' && (
        <select {...comunes} className={estiloLinea}>
          <option value="">Elige una opción</option>
          {opcionesDeCampo(campo, valores).map((o) => (
            <option key={o.id} value={o.id}>
              {o.nombre}
              {o.extra > 0 ? ` (+${formatoPrecio(o.extra)})` : ''}
            </option>
          ))}
        </select>
      )}
      {campo.tipo === 'texto' && (
        <input
          {...comunes}
          type="text"
          autoComplete={campo.autoComplete ?? 'off'}
          maxLength={campo.maximo ?? 60}
          placeholder={campo.ejemplo}
          className={estiloLinea}
        />
      )}
      {campo.tipo === 'area' && (
        <textarea {...comunes} rows={3} maxLength={campo.maximo ?? 200} placeholder={campo.ejemplo} className={`${estiloCampo} rounded-tarjeta py-3`} />
      )}
      {campo.tipo === 'numero' && (
        <input {...comunes} type="number" inputMode="numeric" autoComplete="off" min={campo.min} max={campo.max} placeholder={campo.ejemplo} className={estiloLinea} />
      )}
      {campo.tipo === 'fecha' && (
        <input
          {...comunes}
          type="date"
          min={fechaMinima(campo.anticipacion)}
          // El foco entra en las partes internas del campo: se marca el campo completo.
          className={`${estiloLinea} focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-(--foco,var(--color-tinta))`}
        />
      )}
      {campo.ayuda && <p className="mt-1 text-sm text-tinta-suave">{campo.ayuda}</p>}
      {campo.tipo === 'fecha' && (
        <p role="status" className="mt-1 font-semibold text-error empty:hidden">
          {estaCerrado(campo.semana, valor) ? 'Ese día está cerrado. Elige otro.' : ''}
        </p>
      )}
    </div>
  );
}

// Formulario definido por datos que arma un mensaje de WhatsApp.
// "precio" es función(valores) y muestra un estimado.
// Un campo de fecha con "semana" (franjas por día) no acepta los días sin atención.
// Un campo "franjas" elige día y hora juntos a partir de "semana" (ver SelectorFranjas).
export default function Formulario({ formulario, prefijo, saludo, cierre, boton, precio, notaPrecio, nota, className = '' }) {
  const { campos, valores } = formulario;
  const visibles = campos.filter((c) => !c.siVale || c.siVale(valores));
  const leidos = visibles.map((campo) => ({ campo, texto: lectura(campo, valores) }));
  // Falta lo obligatorio, y también una fecha o un número escritos que no valen.
  const faltan = leidos
    .filter(({ campo, texto }) => {
      const mal = ['fecha', 'numero', 'franjas'].includes(campo.tipo) && valores[campo.id] !== '';
      return !texto && (campo.requerido || mal);
    })
    .map(({ campo }) => ayudaDeError(campo, valores[campo.id]));
  const total = precio?.(valores);

  const mensaje = [
    saludo,
    ...leidos.filter((l) => l.texto).map(({ campo, texto }) => `• ${campo.resumen ?? campo.etiqueta}: ${texto}`),
    total != null && `Precio estimado: ${formatoPrecio(total)}`,
    cierre,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className={`space-y-5 rounded-tarjeta bg-campo p-4 text-tinta [--foco:var(--color-tinta)] md:p-6 ${className}`}>
      {visibles.map((c) => (
        <Campo key={c.id} campo={c} formulario={formulario} prefijo={prefijo} />
      ))}
      {precio && (
        <div className="border-t-2 border-dashed border-borde pt-4">
          <p aria-live="polite" className="flex items-baseline justify-between gap-4">
            <span className="font-semibold">Precio estimado</span>
            <span className="font-display text-3xl font-titulo tabular-nums">{total == null ? '—' : formatoPrecio(total)}</span>
          </p>
          {notaPrecio && <p className="text-sm text-tinta-suave">{notaPrecio}</p>}
        </div>
      )}
      <BotonWhatsApp falta={faltan.length ? `Completa: ${faltan.join(', ')}.` : ''} mensaje={mensaje}>
        {boton}
      </BotonWhatsApp>
      {nota && <p className="text-sm text-tinta-suave">{nota}</p>}
    </div>
  );
}
