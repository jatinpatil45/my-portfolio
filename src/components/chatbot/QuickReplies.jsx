import { useEffect, useRef } from 'react';

/**
 * QuickReplies Component for Jatin AI
 *
 * Displays a clean single-row strip of quick-reply suggestion chips.
 */

const QuickReplies = ({ suggestions = [], onSelect, disabled = false }) => {
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollLeft = 0;
    }
  }, [suggestions]);

  if (!Array.isArray(suggestions) || suggestions.length === 0) {
    return null;
  }

  return (
    <div className="jatin-chatbot-suggestions" aria-label="Suggested questions">
      <div
        key={suggestions.join('|')}
        ref={listRef}
        className="jatin-chatbot-suggestions-list"
      >
        {suggestions.map((question) => (
          <button
            key={question}
            type="button"
            className="jatin-chatbot-chip"
            onClick={() => onSelect(question, 'quick_reply')}
            disabled={disabled}
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickReplies;
