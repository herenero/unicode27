import { thanks } from '../data/thanks';

export default function Thanks() {
  if (!thanks.show) return null;
  return (
    <section id="thanks" className="section thanks" aria-labelledby="thanks-title">
      <div className="thanks-inner">
        <h2 id="thanks-title">{thanks.heading}</h2>
        <div className="thanks-body">
          {thanks.paragraphs.map((paragraph, index) => (
            <p className="body-copy" key={index}>
              {paragraph}
            </p>
          ))}
          {thanks.recordings?.href && (
            <a
              className="button thanks-button"
              href={thanks.recordings.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {thanks.recordings.label} <span aria-hidden="true">▶</span>
              <span className="visually-hidden">(유튜브 재생목록, 새 창)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
