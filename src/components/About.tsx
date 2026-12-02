import Doodle from './Doodle';
import { FACTS } from '@/data/content';

export default function About() {
  return (
    <section id="about">
      <Doodle name="asteroid" depth={0.3} glow />
      <div className="w about">
        <div className="about-body">
        <div className="about-main">
        <header className="sec-h" data-reveal>
          <h2>Curious about how things work, and why they break.</h2>
        </header>
          <div data-reveal>
            <p>
              Motivated Computing student at College for Professional Studies, Kathmandu, with hands-on experience building web
              applications using Java (Spring Boot), Python (Flask), React, and MySQL. Strong foundation in software development
              with a focus on writing clean, maintainable code and delivering functional, user-friendly solutions. Works well in
              team environments and is eager to grow as a software developer.
            </p>
          </div>
          </div>
          <dl className="facts" data-reveal>
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="label">{f.label}</dt>
                <dd>{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
