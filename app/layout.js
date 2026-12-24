import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: '나의 책장 (My Bookshelf)',
  description: '루나 카페 프로젝트를 응용한 개인 독서 기록 웹 애플리케이션',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
