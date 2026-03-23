import React, { useState } from 'react';

const FeedbackForm = ({ onSubmitted, onShowFeedbackList }) => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || !date) return;

    try {
      await fetch('http://localhost:5000/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message, date }),
      });
      setName('');
      setMessage('');
      setDate('');
      onSubmitted?.();
    } catch (err) {
      console.error('Failed to submit feedback:', err);
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-white shadow-lg p-6 rounded-xl mt-4 w-full max-w-2xl mx-auto border border-indigo-100">
      <h2 className="text-xl font-normal mb-4 text-black-700 text-center">We Value Your Feedback</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          style={{ fontSize: '17.5px' }}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your feedback here..."
          style={{ fontSize: '17.5px' }}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
          rows={4}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ fontSize: '17px' }}
          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          style={{ fontSize: '16.5px' }}
          className="bg-gradient-to-r from-blue-200 to-blue-100 text-black px-5 py-2 rounded shadow-md hover:scale-105"
        >
          Submit Feedback
        </button>
      </form>

      <div className="mt-6 border-t pt-4 text-right">
  <button
    onClick={onShowFeedbackList}
    style={{fontSize:'16px'}}
    className="inline-block text-black-600 font-normal hover:underline hover:text-black-800 transition"
  >
    View All Feedback
  </button>
</div>
    </div>
  );
};

export default FeedbackForm;