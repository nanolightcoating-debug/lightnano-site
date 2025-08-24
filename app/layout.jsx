import "./globals.css";

export const metadata = {
  title: "라이트나노코팅",
  description: "재질별 맞춤 프리미엄 나노코팅 — 라이트나노코팅",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
