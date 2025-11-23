import './global.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ch">
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
