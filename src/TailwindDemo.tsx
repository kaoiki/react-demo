export default function TailwindDemo() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 text-white">
      <h1 className="text-6xl font-bold drop-shadow-lg mb-6 tracking-tight">
        🚀 TailwindCSS 4 + Kanit
      </h1>

      <p className="text-lg mb-10 font-medium opacity-90">
        Experience the <span className="text-yellow-300 font-semibold">power</span> of utility-first design
      </p>

      <button
        onClick={() => alert('Hello from Tailwind + Kanit ✨')}
        className="px-8 py-3 rounded-full bg-white text-purple-700 font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-transform duration-200 active:scale-95"
      >
        Click Me 💫
      </button>

      <div className="mt-16 flex gap-4">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-yellow-300 to-red-500 shadow-lg animate-bounce"></div>
        <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-green-300 to-cyan-500 shadow-lg animate-pulse"></div>
        <div className="w-16 h-16 rounded-xl bg-gradient-to-tr from-blue-300 to-indigo-500 shadow-lg animate-spin-slow"></div>
      </div>

      <footer className="absolute bottom-6 text-sm opacity-80">
        Made with ❤️ & Tailwind 4.x + Kanit
      </footer>
    </div>
  )
}
