'use client';

import { useState, useEffect } from 'react';
import { books as initialBooks } from '@/data/books';
import BookCard from '@/components/BookCard';

const CATEGORIES = ['전체', '개발', '소설', '자기계발'];

export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchTerm, setSearchTerm] = useState('');
  const [wishedIds, setWishedIds] = useState([]);

  // 데이터 불러오기 & 로딩 상태 시뮬레이션
  useEffect(() => {
    const saved = localStorage.getItem('wishedBooks');
    if (saved) setWishedIds(JSON.parse(saved));

    const timer = setTimeout(() => {
      setBooks(initialBooks);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleToggleWish = (id) => {
    setWishedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      localStorage.setItem('wishedBooks', JSON.stringify(next));
      return next;
    });
  };

  const filteredBooks = books.filter((book) => {
    const matchCategory =
      selectedCategory === '전체' || book.category === selectedCategory;
    const matchSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section>
      <h1 className="page-title">오늘의 책장</h1>
      <p className="page-desc">
        읽은 책과 읽고 싶은 책을 한눈에 정리하고 기록하는 개인 독서 공간입니다.
      </p>

      <div className="controls">
        <input
          type="text"
          className="search-input"
          placeholder="도서명 또는 저자를 검색하세요..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="category-tabs">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`tab-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="state-box">
          <h3>도서 목록을 불러오는 중입니다...</h3>
          <p>잠시만 기다려 주세요.</p>
        </div>
      ) : filteredBooks.length === 0 ? (
        <div className="state-box">
          <h3>찾으시는 도서가 없습니다.</h3>
          <p>검색어를 변경하거나 다른 카테고리를 선택해 보세요.</p>
        </div>
      ) : (
        <div className="book-grid">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isWished={wishedIds.includes(book.id)}
              onToggleWish={handleToggleWish}
            />
          ))}
        </div>
      )}
    </section>
  );
}
