import { Fragment } from 'react';

/** Renderiza texto plano: párrafos separados por línea en blanco y viñetas con "• ". */
export function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/);
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        const bullets = lines.filter((l) => l.trim().startsWith('• '));
        if (bullets.length === lines.length) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{l.trim().slice(2)}</li>
              ))}
            </ul>
          );
        }
        return (
          <Fragment key={i}>
            {lines.some((l) => l.trim().startsWith('• ')) ? (
              <>
                {lines.filter((l) => !l.trim().startsWith('• ')).map((l, j) => <p key={'p' + j}>{l}</p>)}
                <ul>{bullets.map((l, j) => <li key={j}>{l.trim().slice(2)}</li>)}</ul>
              </>
            ) : (
              <p>{b}</p>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}
