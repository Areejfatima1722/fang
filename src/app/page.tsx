export default function Home() {
  return (
    <main>

      {/* Header */}
      <header className="p-5 bg-blue-600 text-white">
        <h1>My Blog</h1>
      </header>

      {/* Posts */}
      <section className="p-10 grid grid-cols-2 gap-6">
        {[1,2,3,4].map(i => (
          <div key={i} className="border rounded p-4">
            <img src="/img2.jpg" className="w-full h-40 object-cover"/>
            <h2 className="mt-2 text-xl">Post {i}</h2>
            <p className="text-gray-600">Short description...</p>
            <button className="mt-2 text-blue-500">Read More</button>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="p-5 bg-blue-600 text-white text-center">
        Blog Footer
      </footer>

    </main>
  );
}