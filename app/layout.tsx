import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>        
        <main 
          // className="flex-1 w-full max-w-[1200px] mx-auto p-4"
        >
          {children}
        </main>
        
      </body>
    </html>
  );
}