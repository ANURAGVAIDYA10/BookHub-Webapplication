import React, { useState } from 'react';
import './DeleteBook.css';
import AdminNavbar from './AdminNavbar';

const DeleteBookForm = () => {
 
  const [bookName, setBookName] = useState('');
  const [bookAuthor, setBookAuthor] = useState('');
  const [bookList, setBookList] = useState([]);
  const [error, setError] = useState('');

  
  const handleSubmit = (e) => {
    e.preventDefault();

   
    if (!bookName || !bookAuthor) {
      setError('Both fields are required.');
      return;
    }

   
    const newBook = { id: Date.now(), name: bookName, author: bookAuthor };
    setBookList([...bookList, newBook]);

   
    setBookName('');
    setBookAuthor('');
    setError('');
  };

 
  const handleDelete = (id) => {
    setBookList(bookList.filter(book => book.id !== id));
  };

  return (
    <>
    <AdminNavbar />
    <div className="delete-book-container">
      <h2>Delete Book</h2>

      {error && <div className="error-message">{error}</div>}

      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="bookName">Book Name:</label>
          <input
            type="text"
            id="bookName"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            placeholder="Enter Book Name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="bookAuthor">Author:</label>
          <input
            type="text"
            id="bookAuthor"
            value={bookAuthor}
            onChange={(e) => setBookAuthor(e.target.value)}
            placeholder="Enter Author Name"
          />
        </div>

        <button type="submit">Remove Book</button>
      </form>

     
      {bookList.length > 0 && (
        <div className="book-list">
          <h3>Books List</h3>
          <ul>
            {bookList.map((book) => (
              <li key={book.id}>
                {book.name} by {book.author}
                <button onClick={() => handleDelete(book.id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
    </>
  );
};

export default DeleteBookForm;
