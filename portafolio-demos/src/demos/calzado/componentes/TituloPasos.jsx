import { Fragment } from 'react';

// Título que entra palabra por palabra, alternando el giro como un paso.
export default function TituloPasos({ texto }) {
  return texto.split(' ').map((palabra, i) => (
    <Fragment key={`${palabra}-${i}`}>
      {i > 0 && ' '}
      <span className="paso" style={{ '--i': i, '--giro': i % 2 ? '-5deg' : '5deg' }}>
        {palabra}
      </span>
    </Fragment>
  ));
}
