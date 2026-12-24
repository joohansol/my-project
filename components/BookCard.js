'use client';

import Link from 'next/link';

export default function BookCard({ book, isWished, onToggleWish }) {
  return (
    <article className="book-card">
      <div className="book-cover" style={{ backgroundColor: book.coverColor }}>
        <span>{book.category}</span>
        <h3>{book.title}</h3>
      </div>
      <div className="book-info">
        <div className="book-meta">
          <span className="badge">{book.status}</span>
          <span className="rating">⭐ {book.rating}</span>
        </div>
        <p className="author">{book.author}</p>
        <div className="card-actions">
          <Link href={`/books/${book.id}`} className="detail-link">
            상세 보기
          </Link>
          <button
            type="button"
            className={`wish-btn ${isWished ? 'active' : ''}`}
            onClick={() => onToggleWish(book.id)}
          >
            {isWished ? '❤️ 찜함' : '🤍 찜하기'}
          </button>
        </div>
      </div>
    </article>
  );
}
