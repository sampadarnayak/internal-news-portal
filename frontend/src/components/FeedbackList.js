import React, { useEffect, useState } from 'react';

const FeedbackList = () => {
  const [feedback, setFeedback] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/feedback')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to fetch feedback');
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setFeedback(data);
        } else {
          setError('Feedback data is not an array');
        }
      })
      .catch((err) => {
        console.error(err);
        setError('Error fetching feedback');
      });
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    const names = name.split(' ');
    return names.map((n) => n[0]).join('').toUpperCase();
  };

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-10 bg-white rounded-lg shadow-lg border border-gray-300 mt-10">
      <h2 className="text-2xl font-normal text-center text-gray-800 mb-8">Feedback Summary</h2>

      {feedback.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">No feedback submitted yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {feedback.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-b from-white to-blue-50 rounded-xl border border-gray-200 shadow hover:shadow-md transition duration-200 p-5 flex flex-col"
            >
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-normal text-sm mr-3">
  {getInitials(item.name)}
</div>
                <div className="flex-1">
                  <p className="text-lg font-medium text-gray-800">
                    {item.name || 'Anonymous'}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.date || 'No date provided'}
                  </p>
                </div>
              </div>

              <p className="text-gray-700 mt-1 whitespace-pre-wrap" style={{ fontSize: '15.5px' }}>
                {item.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeedbackList;