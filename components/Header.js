import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">📚 나의 책장</Link>
      <nav>
        <Link href="/">전체 도서</Link>
        <Link href="/reading-list">읽고 싶은 책</Link>
        <Link href="/about">소개</Link>
      </nav>
    </header>
  );
}
