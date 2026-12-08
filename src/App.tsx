import { Link, Route, Routes } from "react-router-dom";
import { DataGraph } from "./components/dataGraph";

export function App() {
  const aside: HTMLElement | null = null;
  const openButton: HTMLButtonElement | null = null;
  const closeBtn: HTMLButtonElement | null = null;

  function AsideOpen(isOpen: boolean) {
    aside?.classList.toggle("translate-x-full", !isOpen);
    aside?.classList.toggle("translate-x-0", isOpen);
  }

  return (
    <>
      <aside
        id="aside"
        className="fixed top-0 right-0 z-50 h-screen w-full bg-white translate-x-full p-4 shadow-xl transition-transform duration-300 ease-in-out flex flex-col md:translate-x-0 md:z-0 md:static"
        ref={aside}
      >
        <section className="flex p-2 my-1 border">
          <button
            id="closeAside"
            aria-label="Закрыть"
            className="my-auto h-min rounded-md p-1 transition border md:hidden"
            onClick={() => AsideOpen(false)}
            ref={closeBtn}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <h2 className="mx-2 p-2 indent-2 text-2xl border md:indent-0">
            Pipeline темы
          </h2>
        </section>
        <nav className="flex flex-col gap-y-4 border p-2">
          <p>Темы цветов</p>
          <p>Темы откликов</p>
          <p>Темы Фриланса</p>
        </nav>
      </aside>

      <div className="flex flex-col gap-y-8">
        <header className="flex h-min p-2 w-full border md:col-start-2">
          <button
            id="button-aside"
            type="button"
            className="my-auto p-2 w-min h-min border md:hidden"
            onClick={() => AsideOpen(true)}
            ref={openButton}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="3" y="4" width="20" height="18" rx="2" />
              <line x1="15" y1="4" x2="15" y2="22" />
            </svg>
          </button>

          <h1 className="text-4xl indent-1 p-2 m-2 border">Pipeline</h1>
          <nav className="flex flex-wrap gap-4 border p-2 my-auto h-max">
            <Link to="/">Главная</Link>
            <Link to="/jobs">Отклики</Link>
            <Link to="/freelance">Фриланс</Link>
          </nav>
        </header>

        <main className="aspect-square min-w-full max-h-full col-start-2 row-start-1 p-4">
          <Routes>
            <Route path="/" element={<DataGraph />} />
            <Route
              path="/jobs"
              element={
                <>
                  <p>Страница откликов</p>
                </>
              }
            />
            <Route
              path="/freelance"
              element={
                <>
                  <p>Страница фриланса</p>
                </>
              }
            />
          </Routes>
        </main>
      </div>
    </>
  );
}
