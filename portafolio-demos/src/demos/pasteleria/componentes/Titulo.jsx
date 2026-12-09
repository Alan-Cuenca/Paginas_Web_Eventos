// La última palabra del título "leuda" al llegar.
export default function Titulo({ texto }) {
  const corte = texto.lastIndexOf(' ');
  return (
    <>
      {texto.slice(0, corte + 1)}
      <span className="palabra-leuda">{texto.slice(corte + 1)}</span>
    </>
  );
}
