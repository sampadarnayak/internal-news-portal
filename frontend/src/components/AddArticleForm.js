import React, { useState, useRef } from 'react';

const AddArticleForm = ({ onAddArticle, onClose }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState('');
  const [imageNames, setImageNames] = useState([]);

  const contentRef = useRef(null);

  const applyStyle = (command) => {
    document.execCommand(command, false, null);
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    for (const file of files) {
      const formData = new FormData();
      formData.append('image', file);

      try {
        const res = await fetch('http://localhost:5000/upload', {
          method: 'POST',
          body: formData,
        });

        const data = await res.json();
        const imgHTML = `<br><img src="${data.imageUrl}" alt="Uploaded" style="max-width:65%; margin:10px 0;" /><br>`;
        contentRef.current.innerHTML += imgHTML;
        setContent(contentRef.current.innerHTML);
        setImageNames((prev) => [...prev, file.name]);
      } catch (err) {
        console.error('Image upload failed', err);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const plainText = contentRef.current.innerText;
    if (!title || !plainText || !category || !date) return;

    const newArticle = {
      title,
      content: contentRef.current.innerHTML,
      category,
      date,
    };

    onAddArticle(newArticle);
    onClose();
  };

  return (
    <div className="bg-gradient-to-r from-indigo-50 to-white shadow-lg p-6 rounded-xl mt-4 w-full max-w-2xl mx-auto border border-indigo-100">
      <h2 className="text-xl font-semibold mb-4 text-black text-center">Add News Article</h2>
      <form onSubmit={handleSubmit} className="space-y-4 text-black">

       <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded outline-none"
          />

        <input
            type="text"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 px-3 py-2 rounded outline-none"
          />

      
        
            <div className="flex space-x-2 mb-2">
              <button type="button" onClick={() => applyStyle('bold')} className="px-2 py-1 border rounded text-sm">B</button>
              <button type="button" onClick={() => applyStyle('italic')} className="px-2 py-1 border rounded text-sm">I</button>
              <button type="button" onClick={() => applyStyle('underline')} className="px-2 py-1 border rounded text-sm">U</button>

            
              <label className="text-sm border rounded px-2 py-1 cursor-pointer bg-gray-100 hover:bg-gray-200">
                📁
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  multiple
                  hidden
                />
              </label>
            </div>

        <div
              contentEditable
              ref={contentRef}
              className="w-full border border-gray-300 px-3 py-2 rounded h-24 overflow-y-auto outline-none"
              placeholder="Content"
              onInput={(e) => setContent(e.currentTarget.innerHTML)}
              data-placeholder="Content"
              style={{ resize: 'vertical' }}
            />
        <style>{`
              [contenteditable][data-placeholder]:empty:before {
                content: attr(data-placeholder);
                color: #a0a0a0;
                pointer-events: none;
              }
            `}</style>

       {imageNames.length > 0 && (
              <div className="mt-2 text-sm text-gray-600 flex flex-wrap gap-2">
                {imageNames.map((name, idx) => (
                  <span key={idx} className="bg-gray-200 px-2 py-1 rounded">{name}</span>
                ))}
              </div>
            )}
          


        <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          />

        <div className="flex justify-end space-x-4 mt-4">
            <button type="submit" className="bg-gradient-to-r from-blue-200 to-blue-100 text-black px-5 py-2 rounded shadow-md hover:scale-105">
              Add
            </button>
            <button type="button" onClick={onClose} className="bg-gradient-to-r from-blue-200 to-blue-100 text-black px-5 py-2 rounded shadow-md hover:scale-105">
              Cancel
            </button>
          </div>

        </form>
      </div>
    
  );
};

export default AddArticleForm;

