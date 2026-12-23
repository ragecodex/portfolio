export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-100 mb-4">404</h1>
        <p className="text-xl text-gray-300 mb-8">
          Page not found
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
        >
          Go Home
        </a>
      </div>
    </main>
  );
}
