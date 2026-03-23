import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

const FullArticle = ({ article }) => {
  const [content, setContent] = useState("");
  const [isMarkdown, setIsMarkdown] = useState(false);

  useEffect(() => {
    const contentPath = article?.contentFile || article?.file;

    if (contentPath) {
      
      fetch(`${process.env.PUBLIC_URL}/articles/${contentPath}`)
        .then((res) => res.text())
        .then((text) => {
          setContent(text);
          setIsMarkdown(true);
        })
        .catch((err) => {
          console.error("Error loading article:", err);
          setContent("Error loading content.");
          setIsMarkdown(false);
        });
    } else if (article?.content) {
      
      setContent(article.content);
      setIsMarkdown(false);
    } else {
      setContent("No content available.");
      setIsMarkdown(false);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="p-8 text-gray-500 text-center text-lg italic">
        Select an article to view its content
      </div>
    );
  }

  return (
    <div className="p-8 bg-white shadow rounded min-h-[80vh]">
      <h2 className="text-3xl font-bold text-black mb-6">{article.title}</h2>

      <div className="prose prose-lg max-w-none text-gray-800">
        {isMarkdown ? (
          <ReactMarkdown
            components={{
              h2: ({ node, ...props }) => (
                <h2 className="text-xl font-bold mt-6 mb-3" {...props} />
              ),
              p: ({ node, ...props }) => (
                <p className="mb-4 leading-relaxed" {...props} />
              ),
              li: ({ node, ...props }) => (
                <li className="ml-5 list-disc mb-2" {...props} />
              ),
            }}
          >
            {content}
          </ReactMarkdown>
        ) : (
          
          <div dangerouslySetInnerHTML={{ __html: content }} />
        )}
      </div>
    </div>
  );
};

export default FullArticle;