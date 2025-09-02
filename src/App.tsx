import { HomePage } from "@components/Home/HomePage";
import { useThemeStore } from "@store/useThemeStore";
import { useUserStore } from "@store/useUserStore";

export default function App() {
  const { theme, toggleTheme } = useThemeStore();
  const { name, setName, clear } = useUserStore();

  return (
    <div className={theme === "dark" ? "bg-black text-white min-h-screen" : "bg-white text-black min-h-screen"}>
      {/* Navbar sederhana */}
      <header className="p-4 flex justify-between items-center border-b border-gray-300">
        <h1 className="font-bold text-xl">Frontend Starter</h1>
        <div className="flex gap-2">
          <button
            className="px-3 py-1 bg-gray-200 text-black rounded hover:bg-gray-300"
            onClick={toggleTheme}
          >
            Toggle Theme
          </button>
          {name ? (
            <button
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              onClick={clear}
            >
              Logout
            </button>
          ) : (
            <button
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              onClick={() => setName("Fredli")}
            >
              Login
            </button>
          )}
        </div>
      </header>

      {/* Halaman utama */}
      <main className="p-6">
        <HomePage />
        <p className="mt-4 text-gray-500">
          Current User: {name ?? "Anonymous"} | Theme: {theme}
        </p>
      </main>
    </div>
  );
}
