import './globals.css';

export const metadata = {
  title: 'S. Parthiban, M.E., (Ph.D.) – Assistant Professor, CSE',
  description:
    'Resume of S. Parthiban, Assistant Professor, Department of Computer Science and Engineering, JJ College of Engineering and Technology, Tiruchirappalli.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
