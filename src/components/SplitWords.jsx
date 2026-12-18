import { Fragment } from 'react';

// Wraps every word in a masked span so GSAP can slide words up into view.
// The space sits outside the inline-block mask so it isn't collapsed.
export default function SplitWords({ text }) {
  const words = text.split(' ');
  return words.map((word, i) => (
    <Fragment key={word + i}>
      <span className="word-mask">
        <span className="word">{word}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}
