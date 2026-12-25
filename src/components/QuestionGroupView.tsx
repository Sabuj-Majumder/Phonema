import type { LinePart, QuestionGroup } from '../content/types';
import { groupNumbers, multiKey, rangeLabel, type Answers } from '../lib/scoring';

interface Props {
  group: QuestionGroup;
  answers: Answers;
  onAnswer: (key: string, value: string | string[]) => void;
  disabled?: boolean;
}

function textValue(answers: Answers, n: number): string {
  const v = answers[String(n)];
  return typeof v === 'string' ? v : '';
}

export function QuestionGroupView({ group, answers, onAnswer, disabled }: Props) {
  const numbers = groupNumbers(group);
  const heading = `Questions ${rangeLabel(numbers)}`;

  return (
    <section className="question-group" aria-label={heading}>
      <header className="group-head">
        <h3>{heading}</h3>
        {group.instructions.map((line) => (
          <p key={line} className="group-instruction">
            {line}
          </p>
        ))}
      </header>
      {group.title && <h4 className="group-title">{group.title}</h4>}
      <GroupBody group={group} answers={answers} onAnswer={onAnswer} disabled={disabled} />
    </section>
  );
}

function GroupBody({ group, answers, onAnswer, disabled }: Props) {
  switch (group.kind) {
    case 'notes':
      return (
        <div className="notes">
          {group.sections.map((section, si) => (
            <div key={si} className={`notes-section notes-${section.style ?? 'plain'}`}>
              {section.heading && <h5>{section.heading}</h5>}
              {section.style === 'form' ? (
                <dl className="form-rows">
                  {section.lines.map((line, li) => (
                    <div key={li} className={`form-row${line.example ? ' is-example' : ''}`}>
                      <dt>{line.label}</dt>
                      <dd>
                        {line.example && <span className="example-tag">Example</span>}
                        <Line parts={line.parts} answers={answers} onAnswer={onAnswer} disabled={disabled} />
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <ul className={section.style === 'bullet' ? 'bullets' : 'plain-lines'}>
                  {section.lines.map((line, li) => (
                    <li key={li}>
                      {line.label && <strong>{line.label} </strong>}
                      <Line parts={line.parts} answers={answers} onAnswer={onAnswer} disabled={disabled} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      );

    case 'choice':
      return (
        <div className="choice-list">
          {group.questions.map((q) => {
            const value = textValue(answers, q.number);
            return (
              <fieldset key={q.number} className="choice-question" id={`q-${q.number}`}>
                <legend>
                  <span className="q-num">{q.number}</span>
                  <span>{q.prompt}</span>
                </legend>
                <div className="options">
                  {q.options.map((o) => (
                    <label key={o.letter} className={`option${value === o.letter ? ' is-selected' : ''}`}>
                      <input
                        type="radio"
                        name={`q-${q.number}`}
                        value={o.letter}
                        checked={value === o.letter}
                        disabled={disabled}
                        onChange={() => onAnswer(String(q.number), o.letter)}
                      />
                      <span className="option-letter">{o.letter}</span>
                      <span className="option-text">{o.text}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            );
          })}
        </div>
      );

    case 'multi': {
      const key = multiKey(group.numbers);
      const raw = answers[key];
      const chosen = Array.isArray(raw) ? raw : [];
      const max = group.numbers.length;
      const toggle = (letter: string) => {
        const next = chosen.includes(letter) ? chosen.filter((l) => l !== letter) : [...chosen, letter];
        if (next.length <= max) onAnswer(key, next.sort());
      };
      return (
        <fieldset className="choice-question" id={`q-${group.numbers[0]}`}>
          <legend>
            <span className="q-num">{rangeLabel(group.numbers)}</span>
            <span>{group.prompt}</span>
          </legend>
          <p className="choose-count" aria-live="polite">
            {chosen.length} of {max} chosen
            {chosen.length === max && ' – to change, untick one first'}
          </p>
          <div className="options">
            {group.options.map((o) => {
              const checked = chosen.includes(o.letter);
              return (
                <label key={o.letter} className={`option${checked ? ' is-selected' : ''}`}>
                  <input
                    type="checkbox"
                    value={o.letter}
                    checked={checked}
                    disabled={disabled || (!checked && chosen.length >= max)}
                    onChange={() => toggle(o.letter)}
                  />
                  <span className="option-letter">{o.letter}</span>
                  <span className="option-text">{o.text}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      );
    }

    case 'map':
      return (
        <div className="map-task">
          <figure className="map-figure">
            <img src={group.image} alt={group.imageAlt} loading="lazy" />
            <figcaption>
              <a href={group.image} target="_blank" rel="noreferrer">
                Open the {group.title ? group.title.toLowerCase() : 'map'} in a new tab
              </a>{' '}
              to see it larger.
            </figcaption>
          </figure>
          <div className="map-items">
            {group.items.map((item) => {
              const value = textValue(answers, item.number);
              return (
                <fieldset key={item.number} className="letter-question" id={`q-${item.number}`}>
                  <legend>
                    <span className="q-num">{item.number}</span>
                    <span>{item.label}</span>
                  </legend>
                  <div className="letter-options">
                    {group.letters.map((letter) => (
                      <label key={letter} className={`letter-option${value === letter ? ' is-selected' : ''}`}>
                        <input
                          type="radio"
                          name={`q-${item.number}`}
                          value={letter}
                          checked={value === letter}
                          disabled={disabled}
                          onChange={() => onAnswer(String(item.number), letter)}
                          aria-label={`${item.label}: ${letter}`}
                        />
                        <span aria-hidden="true">{letter}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
          </div>
        </div>
      );

    case 'matching':
      return (
        <div className="matching-task">
          <div className="option-box">
            <h5>{group.boxTitle}</h5>
            <ul>
              {group.options.map((o) => (
                <li key={o.letter}>
                  <strong>{o.letter}</strong> {o.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="matching-items">
            <h5>{group.itemsTitle}</h5>
            {group.items.map((item) => (
              <div key={item.number} className="matching-row" id={`q-${item.number}`}>
                <label htmlFor={`select-${item.number}`}>
                  <span className="q-num">{item.number}</span>
                  <span>{item.label}</span>
                </label>
                <select
                  id={`select-${item.number}`}
                  value={textValue(answers, item.number)}
                  disabled={disabled}
                  onChange={(e) => onAnswer(String(item.number), e.target.value)}
                >
                  <option value="">Choose a letter</option>
                  {group.options.map((o) => (
                    <option key={o.letter} value={o.letter}>
                      {o.letter} – {o.text}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

function Line({
  parts,
  answers,
  onAnswer,
  disabled,
}: {
  parts: LinePart[];
  answers: Answers;
  onAnswer: (key: string, value: string) => void;
  disabled?: boolean;
}) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i}>{p}</span>
        ) : (
          <span key={i} className="gap" id={`q-${p.gap}`}>
            <label className="q-num" htmlFor={`gap-${p.gap}`}>
              {p.gap}
            </label>
            <input
              id={`gap-${p.gap}`}
              type="text"
              className={textValue(answers, p.gap).trim() ? 'is-filled' : ''}
              value={textValue(answers, p.gap)}
              onChange={(e) => onAnswer(String(p.gap), e.target.value)}
              disabled={disabled}
              aria-label={`Question ${p.gap}`}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
            />
          </span>
        ),
      )}
    </>
  );
}
