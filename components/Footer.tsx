export default function Footer() {
  //const year = new Date().getFullYear();
  const year = 2026;
  return (
    <footer className="border-t border-gray-200 py-6 dark:border-gray-800">
      <p className="text-center text-sm text-gray-500 dark:text-gray-400">
        © {year} MyApp
      </p>
    </footer>
  );
}