interface HighlightedTextProps {
  text: string;
  textToMatch: string
}

const HighlightedText = ({ text, textToMatch }: HighlightedTextProps) => {
  if (!textToMatch.trim()) {
    return <>{text}</>;
  }

  const regex = new RegExp(`(${textToMatch})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <mark key={index} style={{ backgroundColor: '#ffeb3b' }}>
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
};

export default HighlightedText;