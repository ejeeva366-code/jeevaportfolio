 import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jeeva | Portfolio",
  description: "Digital creator and software developer portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body 
        style={{ 
          margin: 0, 
          padding: 0, 
          backgroundColor: '#050505', 
          color: '#ffffff',
          overflowX: 'hidden' 
        }}
      >
        {children}
      </body>
    </html>
  );
}