'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { books } from '@/data/books';
import BookCard from '@/components/BookCard';

export default function ReadingListPage() {
  const [wishedIds, setWishedIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('wishedBooks');
    if (saved) setWishedIds(JSON.parse(saved));
    setIsLoading(false);
  }, []);

  const handleToggleWish = (id) => {
    setWishedIds((prev) => {
      const next = prev.filter((item) => item !== id);
      localStorage.setItem('wishedBooks', JSON.stringify(next));
      return next;
    });
  };

  const wishedBooks = books.filter((b) => wishedIds.includes(b.id));

  return (
    <section>
      <h1 className="page-title">읽고 싶은 책</h1>
      <p className="page-desc">
        하트(찜하기)를 눌러 모아둔 나만의 독서 위시리스트입니다.
      </p>

      {isLoading ? (
        <div className="state-box">
          <h3>목록을 불러오는 중입니다...</h3>
        </div>
      ) : wishedBooks.length === 0 ? (
        <div className="state-box">
          <h3>아직 찜한 도서가 없습니다.</h3>
          <p>전체 도서 목록에서 관심 있는 책의 찜하기 버튼을 눌러보세요.</p>
          <br />
          <Link href="/" className="detail-link">전체 도서 보러가기 →</Link>
        </div>
      ) : (
        <div className="book-grid">
          {wishedBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isWished={true}
              onToggleWish={handleToggleWish}
            />
          ))}
        </div>
      )}
    </section>
  );
}
