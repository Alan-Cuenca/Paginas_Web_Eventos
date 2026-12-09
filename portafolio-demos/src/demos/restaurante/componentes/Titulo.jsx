// La última palabra del título llega deslizada, como un plato por la mesa.
export default function Titulo({ texto }) {
  const corte = texto.lastIndexOf(' ');
  return (
    <>
      {texto.slice(0, corte + 1)}
      <span className="palabra-servida">{texto.slice(corte + 1)}</span>
    </>
  );
}
