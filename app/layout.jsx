import './globals.css';

export const metadata = {
  title: 'SafeBet IQ Live',
  description: 'Educational sports prediction dashboard using live odds feeds and a disciplined 70%+ model rule.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
