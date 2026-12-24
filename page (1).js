import Link from 'next/link';
import { books } from '@/data/books';

export default function BookDetailPage({ params }) {
  const book = books.find((b) => b.id === params.id);

  if (!book) {
    return (
      <div className="state-box">
        <h3>도서를 찾을 수 없습니다.</h3>
        <p>존재하지 않거나 삭제된 도서입니다.</p>
        <br />
        <Link href="/" className="detail-link">← 전체 도서로 돌아가기</Link>
      </div>
    );
  }

  return (
    <section>
      <Link href="/" className="back-link">← 전체 도서 목록으로</Link>
      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-cover" style={{ backgroundColor: book.coverColor }}>
            <span>{book.category}</span>
            <h2>{book.title}</h2>
          </div>
          <div className="detail-body">
            <span className="badge">{book.status}</span>
            <h1>{book.title}</h1>
            <p><strong>저자:</strong> {book.author}</p>
            <p><strong>분량:</strong> {book.pages}쪽</p>
            <p><strong>평점:</strong> ⭐ {book.rating} / 5.0</p>
          </div>
        </div>

        <div className="detail-section">
          <h2>책 소개</h2>
          <p>{book.summary}</p>
        </div>

        <div className="detail-section">
          <h2>나의 한줄평</h2>
          <p>{book.review}</p>
        </div>
      </div>
    </section>
  );
}
