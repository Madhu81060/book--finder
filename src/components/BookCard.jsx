import '../styles/BookCard.css';

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-cover-wrapper">
        {book.cover ? (
          <img src={book.cover} alt={book.title} className="book-cover" />
        ) : (
          <div className="book-cover-placeholder">
            <span>No Cover</span>
          </div>
        )}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <p className="book-year">{book.year}</p>
      </div>
    </div>
  );
}
