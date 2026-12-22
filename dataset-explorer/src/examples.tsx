import { useState } from 'react';
import { ArrowUpRight, CircleCheck, CircleX, CodeXml, Image } from 'lucide-react';
import type { Operation } from './data';
import { useDiagram } from './diagram-theme';

function Requirement({ text, heading: Heading = 'h3' }: { text: string; heading?: 'h3' | 'h4' }) {
  return (
    <div className="requirement">
      <Heading>Requirement</Heading>
      <p>{text}</p>
    </div>
  );
}

export function Examples({ op }: { op: Operation }) {
  if (op.format === 'plantuml') return <PlantUmlExamples op={op} />;
  const groups = ['preserving', 'violating'] as const;
  const shared =
    op.variants.length > 1 &&
    op.variants.every((v) => !v.before && v.after === op.variants[0].after);
  return (
    <section className="examples">
      <h2>Illustrative examples</h2>
      <Requirement text={op.requirement} />
      {shared && <Comparison before={op.before} after={op.variants[0].after} />}
      <h2 className="variations">Variations</h2>
      <div className="outcomes">
        {groups.map((effect) => {
          const variants = op.variants.filter((v) => v.effect === effect);
          return (
            <section key={effect}>
              <h3 className={effect}>{effect === 'preserving' ? 'Valid' : 'Invalid'}</h3>
              {variants.map((v) => (
                <div className="variant" key={v.id}>
                  <strong>{v.name}</strong>
                  {!shared && <Comparison before={v.before ?? op.before} after={v.after} />}
                  <p>{v.rationale}</p>
                  <code>{v.id}</code>
                </div>
              ))}
              {!variants.length && <p className="muted">{op.limitations?.[effect]}</p>}
            </section>
          );
        })}
      </div>
    </section>
  );
}

function ExampleDiagram({
  id,
  source,
  original = false,
  showSource,
}: {
  id: string;
  source: string;
  original?: boolean;
  showSource: boolean;
}) {
  const [missing, setMissing] = useState(false);
  const label = original ? 'Original model' : 'Modified model';
  const file = '/api/examples/' + id + (original ? '-before' : '-after') + '.svg';
  const diagram = useDiagram(file);
  if (showSource || missing || diagram?.error) {
    return (
      <div className="example-code">
        {missing && !showSource && (
          <p role="alert">Diagram unavailable. Showing PlantUML source.</p>
        )}
        <pre aria-label={label + ' for ' + id}>{`@startuml\n${source}\n@enduml`}</pre>
      </div>
    );
  }
  return (
    <a
      className="example-image"
      href={file}
      target="_blank"
      rel="noreferrer"
      title="Open diagram in a new tab"
    >
      {diagram?.src ? (
        <img
          src={diagram.src}
          width={diagram.width}
          height={diagram.height}
          alt={label + ' for ' + id}
          onError={() => setMissing(true)}
        />
      ) : (
        <span role="status">Loading diagram…</span>
      )}
      <ArrowUpRight size={16} />
    </a>
  );
}

function PlantUmlExamples({ op }: { op: Operation }) {
  const [showSource, setShowSource] = useState(false);
  const separateOriginals = op.variants.some((v) => v.before);
  const separateRequirements = op.variants.some((v) => v.requirement);
  const valid = op.variants.filter((v) => v.effect === 'preserving');
  const invalid = op.variants.filter((v) => v.effect === 'violating');
  return (
    <section className="examples">
      <div className="row">
        <h2>Illustrative examples</h2>
        <button className="source-switch" onClick={() => setShowSource(!showSource)}>
          {showSource ? (
            <>
              <Image />
              Show diagrams
            </>
          ) : (
            <>
              <CodeXml />
              PlantUML source
            </>
          )}
        </button>
      </div>
      {separateRequirements && separateOriginals ? (
        <p>Each variation has its own requirement and original model.</p>
      ) : (
        <div className="starting-point">
          {!separateRequirements && <Requirement text={op.requirement} />}
          {!separateOriginals && (
            <div>
              <h3>Original model</h3>
              <ExampleDiagram id={op.id} source={op.before} original showSource={showSource} />
            </div>
          )}
        </div>
      )}
      {Array.from({ length: Math.max(valid.length, invalid.length) }, (_, index) => (
        <div className="example-pair" key={index}>
          {[valid[index], invalid[index]].map((v) => {
            if (!v) return null;
            const validExample = v.effect === 'preserving';
            const limitation = op.limitations?.[validExample ? 'violating' : 'preserving'];
            return (
              <section className="worked-example" key={v.id}>
                <div>
                  <div className="row">
                    <strong className={v.effect}>
                      {validExample ? <CircleCheck size={16} /> : <CircleX size={16} />}
                      {validExample ? 'Valid' : 'Invalid'}
                    </strong>
                    <code>{v.id}</code>
                  </div>
                  <h3>{v.name}</h3>
                </div>
                {separateRequirements && (
                  <Requirement heading="h4" text={v.requirement ?? op.requirement} />
                )}
                {separateOriginals && (
                  <div className="individual-original">
                    <h4>Original model</h4>
                    <ExampleDiagram
                      id={v.before ? v.id : op.id}
                      source={v.before ?? op.before}
                      original
                      showSource={showSource}
                    />
                  </div>
                )}
                <div className="changed-model">
                  {separateOriginals && <h4>Modified model</h4>}
                  <ExampleDiagram id={v.id} source={v.after} showSource={showSource} />
                </div>
                <div>
                  <p>{v.rationale}</p>
                  {index === 0 && limitation && (
                    <div className="limitation">
                      <strong>{validExample ? 'Invalid — N/A' : 'Valid — N/A'}</strong>
                      <p>{limitation}</p>
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>
      ))}
    </section>
  );
}

function Comparison({ before, after }: { before: string; after: string }) {
  return (
    <dl className="comparison">
      {[
        ['Original', before],
        ['Modified', after],
      ].map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value.split(' / ').map((line) => (
              <Fragment key={line} line={line} />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Fragment({ line }: { line: string }) {
  const association = /^(\w+) \[([\d.*]+)\] -- \[([\d.*]+)\] (\w+)$/.exec(line);
  if (association) {
    const [, left, l, r, right] = association;
    return (
      <div className="association" role="img" aria-label={line}>
        <span>{left}</span>
        <b>{l}</b>
        <b>{r}</b>
        <span>{right}</span>
      </div>
    );
  }
  const entity = /^(\w+) \{(.*)\}$/.exec(line);
  if (entity)
    return (
      <div className="entity">
        <b>{entity[1]}</b>
        {entity[2] && <span>{entity[2]}</span>}
      </div>
    );
  return <div>{line}</div>;
}
