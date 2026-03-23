import React, { useState, useEffect } from 'react';

const Sidebar = ({ articles = [], onSelectArticle, onDeleteArticle }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [groupedArticles, setGroupedArticles] = useState([]);

  useEffect(() => {
    if (!Array.isArray(articles)) return;

    const normalized =
      articles.length > 0 && !articles[0].articles
        ? articles.reduce((acc, article) => {
            const found = acc.find((g) => g.category === article.category);
            if (found) {
              found.articles.push(article);
            } else {
              acc.push({ category: article.category, articles: [article] });
            }
            return acc;
          }, [])
        : articles;

    setGroupedArticles(normalized);
  }, [articles]);

  const categories =
    groupedArticles && Array.isArray(groupedArticles)
      ? ['All', ...new Set(groupedArticles.map((c) => c.category))]
      : ['All'];

  const filteredArticles =
    selectedCategory === 'All'
      ? groupedArticles
      : groupedArticles.filter((cat) => cat.category === selectedCategory);

  return (
    <div
      className="space-y-6 overflow-y-auto max-h-screen px-4 py-6 bg-cover bg-center scroll-smooth"
     
    >
      
      <div className="mb-4">
        <label className="block mb-2 font-normal text-gray-900">
          Filter by Category:
        </label>
        <select
          className="w-full border border-gray-300 rounded px-2 py-1"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {filteredArticles &&
        filteredArticles.map((category, idx) => (
          <div key={idx}>
            <h2 className="text-xl font-semibold text-black-800 mb-2 border-b pb-1">
              {category.category}
            </h2>
            <ul className="space-y-1 pl-2">
              {category.articles &&
                category.articles.map((article, i) => (
                  <li
                    key={i}
                    onClick={() => onSelectArticle(article)}
                    className="group flex justify-between items-center text-black-800 hover:bg-white px-2 py-1 rounded cursor-pointer transition duration-200"
                  >
                    <span className="focus:outline-none">{article.title}</span>
                    <button
                      className="ml-2 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteArticle(article.title);
                      }}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
    </div>
  );
};

export default Sidebar;
