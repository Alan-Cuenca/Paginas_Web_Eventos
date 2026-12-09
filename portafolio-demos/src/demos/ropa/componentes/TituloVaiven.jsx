// La última palabra del título va en cursiva y se mece al llegar.
export default function TituloVaiven({ texto }) {
  const corte = texto.lastIndexOf(' ') + 1;
  return (
    <>
      {texto.slice(0, corte)}
      <em className="palabra-vaiven">{texto.slice(corte)}</em>
    </>
  );
}
