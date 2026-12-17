/**
 * Renders article bodies, which use a tiny Markdown subset:
 *   "## Heading", "- list item", and blank-line separated paragraphs.
 * Everything becomes React elements, so no HTML is ever injected.
 */
function parse(text) {
  const blocks = [];
  let list = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('- ')) {
      if (!list) {
        list = { type: 'list', items: [] };
        blocks.push(list);
      }
      list.items.push(line.slice(2));
      continue;
    }
    list = null;
    if (line.startsWith('## ')) blocks.push({ type: 'heading', text: line.slice(3) });
    else if (line) blocks.push({ type: 'p', text: line });
  }
  return blocks;
}

export default function ArticleContent({ content }) {
  return (
    <div className="prose">
      {parse(content).map((b, i) => {
        if (b.type === 'heading') return <h2 key={i}>{b.text}</h2>;
        if (b.type === 'list') {
          return (
            <ul key={i} className="bullet-list">
              {b.items.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          );
        }
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}
