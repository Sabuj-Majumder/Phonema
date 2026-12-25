import { useMemo, useState } from 'react';
import type { VocabItem, VocabLevel, VocabularyStage as Vocab } from '../content/types';
import { Pronounce } from './Pronounce';
import { findTerm } from '../lib/findTerm';

const LETTERS = 'ABCDEFGHIJ'.split('');
const slug = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, '-');

const LEVELS: { id: VocabLevel; name: string; short: string; about: string }[] = [
  { id: 'key', name: 'Key words', short: 'Key word', about: 'harder words about the topic of the recording.' },
  { id: 'everyday', name: 'Everyday words', short: 'Everyday', about: 'common words you will hear and use often.' },
];

type Filter = 'all' | VocabLevel;

interface Props {
  vocab: Vocab;
  matches: Record<string, string>;
  checked: boolean;
  known: string[];
  onMatch: (term: string, meaning: string) => void;
  onCheck: () => void;
  onToggleKnown: (term: string) => void;
}

export function VocabularyStage({ vocab, matches, checked, known, onMatch, onCheck, onToggleKnown }: Props) {
  const [filter, setFilter] = useState<Filter>('all');
  const [showAnswers, setShowAnswers] = useState(false);

  const items = vocab.items;
  const byLevel = (level: VocabLevel) => items.filter((i) => i.level === level);
  const visible = filter === 'all' ? items : byLevel(filter);
  const knownCount = items.filter((i) => known.includes(i.term)).length;
  const correctCount = items.filter((i) => matches[i.term] === i.meaning).length;
  const allMatched = items.every((i) => matches[i.term]);

  return (
    <div className="vocab">
      <section aria-labelledby="vocab-learn">
        <div className="vocab-hero">
          <div className="vocab-hero-text">
            <h3 id="vocab-learn">Learn the words</h3>
            <p>{vocab.topicIntro}</p>
          </div>
          <div className="vocab-hero-side">
            <ul className="vocab-stats" aria-label="Words in this stage">
              <li>
                <strong>{items.length}</strong> words
              </li>
              {LEVELS.map((l) => (
                <li key={l.id}>
                  <strong>{byLevel(l.id).length}</strong> {l.name.toLowerCase()}
                </li>
              ))}
            </ul>
            <div className="vocab-meter">
              <div className="vocab-meter-label">
                <span>Words I know</span>
                <span>
                  {knownCount} / {items.length}
                </span>
              </div>
              <div
                className="vocab-meter-track"
                role="progressbar"
                aria-label="Words marked as known"
                aria-valuemin={0}
                aria-valuemax={items.length}
                aria-valuenow={knownCount}
              >
                <span style={{ width: `${(knownCount / items.length) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        <div className="vocab-toolbar">
          <div className="vocab-filter" role="group" aria-label="Show words">
            {(['all', 'key', 'everyday'] as Filter[]).map((f) => {
              const count = f === 'all' ? items.length : byLevel(f).length;
              const label = { all: 'All words', key: 'Key words', everyday: 'Everyday' }[f];
              return (
                <button
                  key={f}
                  type="button"
                  className={`filter-btn${filter === f ? ' is-active' : ''}`}
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {label} <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
          <ul className="vocab-legend">
            {LEVELS.map((l) => (
              <li key={l.id} className={`level-${l.id}`}>
                <span className="legend-dot" aria-hidden="true" />
                <span>
                  <strong>{l.name}:</strong> {l.about}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="vocab-cards">
          {visible.map((item) => (
            <VocabCard
              key={item.term}
              item={item}
              number={items.indexOf(item) + 1}
              isKnown={known.includes(item.term)}
              onToggleKnown={() => onToggleKnown(item.term)}
            />
          ))}
        </ul>
      </section>

      <section aria-labelledby="vocab-practise" className="vocab-practise">
        <h3 id="vocab-practise">Practise: match the words</h3>
        <p>
          {vocab.matchingInstructions} There are two short rounds. This activity is for practice and is not part of your
          score.
        </p>

        {LEVELS.map((level, roundIndex) => (
          <MatchRound
            key={level.id}
            title={`Round ${roundIndex + 1} · ${level.name}`}
            level={level.id}
            items={byLevel(level.id)}
            matches={matches}
            checked={checked}
            showAnswers={showAnswers}
            onMatch={onMatch}
          />
        ))}

        <div className="actions-row">
          <button type="button" className="btn btn-secondary" onClick={onCheck} disabled={!allMatched}>
            Check my matches
          </button>
          {checked && correctCount < items.length && (
            <button type="button" className="btn btn-ghost" onClick={() => setShowAnswers((s) => !s)}>
              {showAnswers ? 'Hide answers' : 'Show answers'}
            </button>
          )}
        </div>
        {!allMatched && <p className="hint">Choose a letter for every word in both rounds, then check your matches.</p>}

        <div aria-live="polite">
          {checked && (
            <div className="notice notice-info transition-message">
              <p>
                <strong>
                  You matched {correctCount} of {items.length} correctly.
                </strong>
              </p>
              <p>
                Now listen to the next recording. See whether you can recognise the words and expressions you have just
                learned.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function VocabCard({
  item,
  number,
  isKnown,
  onToggleKnown,
}: {
  item: VocabItem;
  number: number;
  isKnown: boolean;
  onToggleKnown: () => void;
}) {
  const level = LEVELS.find((l) => l.id === item.level)!;
  return (
    <li className={`vocab-card level-${item.level}${isKnown ? ' is-known' : ''}`}>
      <div className="vocab-card-head">
        <span className="vocab-num" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </span>
        <div className="vocab-title">
          <p className="vocab-term">{item.term}</p>
          <p className="vocab-tags">
            <span className="level-tag">{level.short}</span>
            <span className="vocab-pos">{item.partOfSpeech}</span>
          </p>
        </div>
        <Pronounce term={item.term} audio={item.audio} />
      </div>
      <div className="vocab-details">
        <p className="vocab-meaning">
          <span className="visually-hidden">Meaning: </span>
          {item.meaning}
        </p>
        <blockquote className="vocab-example">
          <span className="vocab-label">Example</span>
          <p>
            <Highlight text={item.example} term={item.term} />
          </p>
        </blockquote>
      </div>
      <div className="vocab-card-foot">
        <p className="vocab-synonym">
          <span className="vocab-label">Synonym</span>
          <span className="synonym-chip">≈ {item.synonym}</span>
        </p>
        <button
          type="button"
          className={`known-btn${isKnown ? ' is-on' : ''}`}
          aria-pressed={isKnown}
          onClick={onToggleKnown}
        >
          <span className="known-check" aria-hidden="true">
            ✓
          </span>
          {isKnown ? 'I know this' : 'Mark as known'}
          <span className="visually-hidden">: {item.term}</span>
        </button>
      </div>
    </li>
  );
}

function MatchRound({
  title,
  level,
  items,
  matches,
  checked,
  showAnswers,
  onMatch,
}: {
  title: string;
  level: VocabLevel;
  items: VocabItem[];
  matches: Record<string, string>;
  checked: boolean;
  showAnswers: boolean;
  onMatch: (term: string, meaning: string) => void;
}) {
  // Meanings in a fixed order that differs from the word order (alphabetical).
  const meanings = useMemo(() => items.map((i) => i.meaning).sort((a, b) => a.localeCompare(b)), [items]);
  const done = items.filter((i) => matches[i.term]).length;
  const headingId = `round-${level}`;

  return (
    <div className={`match-round level-${level}`} role="group" aria-labelledby={headingId}>
      <div className="match-round-head">
        <h4 id={headingId}>{title}</h4>
        <span className="round-count">
          {done} / {items.length} chosen
        </span>
      </div>
      <div className="meaning-box">
        <h5>Meanings</h5>
        <ol className="meaning-list">
          {meanings.map((m, i) => (
            <li key={m}>
              <strong>{LETTERS[i]}</strong> {m}
            </li>
          ))}
        </ol>
      </div>
      <div className="match-rows">
        {items.map((item) => {
          const value = matches[item.term] ?? '';
          const state = checked && value ? (value === item.meaning ? 'right' : 'wrong') : '';
          const correctLetter = LETTERS[meanings.indexOf(item.meaning)];
          return (
            <fieldset
              key={item.term}
              className={`match-row ${state ? `is-${state}` : ''}`}
              aria-describedby={state ? `match-${slug(item.term)}-status` : undefined}
            >
              <legend className="match-term">{item.term}</legend>
              <div className="letter-options">
                {meanings.map((m, i) => (
                  <label key={m} className={`letter-option${value === m ? ' is-selected' : ''}`}>
                    <input
                      type="radio"
                      name={`match-${slug(item.term)}`}
                      value={LETTERS[i]}
                      checked={value === m}
                      onChange={() => onMatch(item.term, m)}
                      aria-label={`${item.term}: ${LETTERS[i]} – ${m}`}
                    />
                    <span aria-hidden="true">{LETTERS[i]}</span>
                  </label>
                ))}
              </div>
              {state && (
                <p id={`match-${slug(item.term)}-status`} className={`match-status status-${state}`}>
                  {state === 'right' ? '✓ Correct' : '✗ Not quite – try again'}
                </p>
              )}
              {showAnswers && value !== item.meaning && (
                <p className="match-answer">
                  Answer: {correctLetter} – {item.meaning}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>
    </div>
  );
}

/** Shows the example sentence with the taught word (in any form, e.g. "overlooked") highlighted. */
function Highlight({ text, term }: { text: string; term: string }) {
  const found = findTerm(text, term);
  if (!found) return <>{text}</>;
  const [start, end] = found;
  return (
    <>
      {text.slice(0, start)}
      <mark className="vocab-highlight">{text.slice(start, end)}</mark>
      {text.slice(end)}
    </>
  );
}
