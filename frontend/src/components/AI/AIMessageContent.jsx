
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

import "highlight.js/styles/github-dark.css";
import "../../styles/ai-message-content.css";

const AIMessageContent = ({ content = "" }) => {
  const response =
    typeof content === "string" ? content : String(content ?? "");

  if (!response.trim()) {
    return null;
  }

  return (
    <div className="ai-message-content">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({ children }) => (
            <h2 className="ai-response-h1">{children}</h2>
          ),

          h2: ({ children }) => (
            <h3 className="ai-response-h2">{children}</h3>
          ),

          h3: ({ children }) => (
            <h4 className="ai-response-h3">{children}</h4>
          ),

          p: ({ children }) => (
            <p className="ai-response-paragraph">{children}</p>
          ),

          ul: ({ children }) => (
            <ul className="ai-response-list">{children}</ul>
          ),

          ol: ({ children }) => (
            <ol className="ai-response-list ai-response-ordered-list">
              {children}
            </ol>
          ),

          li: ({ children }) => (
            <li>{children}</li>
          ),

          strong: ({ children }) => (
            <strong className="ai-response-strong">
              {children}
            </strong>
          ),

          blockquote: ({ children }) => (
            <blockquote className="ai-response-quote">
              {children}
            </blockquote>
          ),

          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {children}
            </a>
          ),

          table: ({ children }) => (
            <div className="ai-response-table-wrapper">
              <table className="ai-response-table">
                {children}
              </table>
            </div>
          ),

          thead: ({ children }) => (
            <thead>{children}</thead>
          ),

          tbody: ({ children }) => (
            <tbody>{children}</tbody>
          ),

          tr: ({ children }) => (
            <tr>{children}</tr>
          ),

          th: ({ children }) => (
            <th>{children}</th>
          ),

          td: ({ children }) => (
            <td>{children}</td>
          ),

          hr: () => (
            <hr className="ai-response-divider" />
          ),

          pre: ({ children }) => (
            <div className="ai-response-code-wrapper">
              <pre>{children}</pre>
            </div>
          ),

          code: ({ className, children }) => {
            const isCodeBlock = Boolean(className);

            return isCodeBlock ? (
              <code className={className}>{children}</code>
            ) : (
              <code className="ai-response-inline-code">
                {children}
              </code>
            );
          },
        }}
      >
        {response}
      </ReactMarkdown>
    </div>
  );
};

export default AIMessageContent;
