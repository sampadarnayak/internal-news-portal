import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import FullArticle from './components/FullArticle';
import AddArticleForm from './components/AddArticleForm';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';

function App() {
  const [articles, setArticles] = useState([]);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showFeedbackList, setShowFeedbackList] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    fetch('http://localhost:5000/articles')
      .then((res) => res.json())
      .then((data) => setArticles(data))
      .catch((err) => console.error("Failed to fetch articles:", err));
  }, []);

  const handleArticleClick = (article) => {
    setSelectedArticle(article);
    navigate(`/article/${encodeURIComponent(article.title)}`);
  };

  const handleAddArticle = (newArticle) => {
    fetch('http://localhost:5000/articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newArticle),
    })
      .then((res) => res.json())
      .then((savedArticle) => {
        setArticles((prev) => {
          const updated = [...prev];
          let categoryGroup = updated.find(c => c.category === savedArticle.category);
          if (!categoryGroup) {
            categoryGroup = { category: savedArticle.category, articles: [] };
            updated.push(categoryGroup);
          }
          categoryGroup.articles.unshift(savedArticle);
          return updated;
        });
        setShowForm(false);
        navigate('/');
      })
      .catch((err) => console.error("Error adding article:", err));
  };

  const handleDeleteArticle = (titleToDelete) => {
    fetch(`http://localhost:5000/articles/${encodeURIComponent(titleToDelete)}`, {
      method: 'DELETE',
    })
      .then((res) => res.json())
      .then(() => {
        setArticles((prev) =>
          prev
            .map((group) => ({
              ...group,
              articles: group.articles.filter((a) => a.title !== titleToDelete),
            }))
            .filter((group) => group.articles.length > 0)
        );

        if (selectedArticle?.title === titleToDelete) {
          setSelectedArticle(null);
          navigate('/');
        }
      })
      .catch((err) => console.error("Error deleting article:", err));
  };

  return (
    <div
      className="flex h-screen font-['Times_New_Roman'] bg-center text-black relative"
      style={{
        background: '#f7f9fc',
        backgroundImage: 'radial-gradient(circle, #b0c4de 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        minHeight: '100vh',
      }}
    >
      <div className="w-1/5 border-r border-gray-300 bg-transparent shadow-md">
        <Sidebar
          articles={articles}
          onSelectArticle={handleArticleClick}
          onDeleteArticle={handleDeleteArticle}
        />
      </div>
      <div className="w-4/5 p-6 overflow-y-auto scroll-smooth relative bg-white/01 rounded-md shadow-sm">
        <div className="absolute top-11 right-6 z-10 flex gap-4">
          <button
            onClick={() => {
              setShowForm(true);
              setShowFeedback(false);
              setShowFeedbackList(false);
              navigate('/add');
            }}
            className="bg-gradient-to-r from-blue-200 to-white-600 text-black px-5 py-2 rounded-full shadow-md hover:scale-105 transform transition duration-300 ease-in-oubg-gradient-to-r from-blue-200 to-blue-100 text-black px-5 py-2 rounded shadow-md hover:scale-105"
          >
            Add News
          </button>
          <button
            onClick={() => {
              setShowForm(false);
              setShowFeedback(true);
              setShowFeedbackList(false);
              navigate('/feedback');
            }}
            className="bg-gradient-to-r from-blue-200 to-white-600 text-black px-5 py-2 rounded-full shadow-md hover:scale-105 transform transition duration-300 ease-in-oubg-gradient-to-r from-blue-200 to-blue-100 text-black px-5 py-2 rounded shadow-md hover:scale-105"
          >
            Feedback
          </button>
        </div>
        <h1 className="text-4xl font-bold text-center py-6 text-black uppercase tracking-wide" >
          News Portal
        </h1>

        <Routes>
          <Route
            path="/"
            element={
              <div className="flex flex-col justify-start items-center w-full h-full pt-[220px]">
  <p className="text-gray-700 italic text-lg animate-pulse">
    Select an article to view its content
  </p>
</div>
            }
          />
          <Route path="/article/:title" element={<FullArticle article={selectedArticle} />} />
          <Route 
  path="/add" 
  element={
    <AddArticleForm 
      onAddArticle={handleAddArticle} 
      onClose={() => {
        setShowForm(false);
        navigate('/'); 
      }} 
    />
  } 
/>
          <Route path="/feedback" element={<FeedbackForm onShowFeedbackList={() => navigate('/feedback-list')} />} />
          <Route path="/feedback-list" element={<FeedbackList />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;