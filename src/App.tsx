import { Link, Route, Routes } from "react-router-dom";
import { DataGraphResponse } from "./components/dataGraphResponse";
import { DataFreelance } from "./components/dataFreelance";
import { DataResponse } from "./components/dataResponse";
import { JobsResponse } from "./pages/JobsResponse";
import { FreelanceOrders } from "./pages/Freelance";
import { useRef } from "react";

export function App() {
  const aside = useRef<HTMLElement | null>(null);

  function AsideOpen(isOpen: boolean) {
    const asideView = aside.current;
    asideView?.classList.toggle("translate-x-full", !isOpen);
    asideView?.classList.toggle("translate-x-0", isOpen);
  }

  return (
    <>
      <aside
        id="aside"
        className="fixed top-0 right-0 z-50 h-screen w-full bg-white translate-x-full p-4 shadow-xl transition-transform duration-300 ease-in-out flex flex-col md:translate-x-0 md:z-0 md:static"
        ref={aside}
      >
        <section className="flex p-2 my-1 border border-border rounded-theme">
          <button
            id="closeAside"
            type="button"
            aria-label="Закрыть"
            className="my-auto h-min  p-1 transition border border-border rounded-theme md:hidden"
            onClick={() => AsideOpen(false)}
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
          <h2 className="mx-2 p-2 indent-2 text-2xl border border-border rounded-theme md:indent-0">
            Темы
          </h2>
        </section>
        <nav className="flex flex-col gap-y-4 border border-border rounded-theme p-2">
          <p>Темы цветов</p>
          <p>Темы откликов</p>
          <p>Темы Фриланса</p>
        </nav>
      </aside>

      <div className="flex flex-col gap-y-8">
        <header className="flex h-min p-2 w-full border border-border md:col-start-2">
          <button
            id="button-aside"
            type="button"
            className="my-auto p-2 w-min h-min border border-border rounded-theme md:hidden"
            onClick={() => AsideOpen(true)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="3" y="4" width="20" height="18" rx="2" />
              <line x1="15" y1="4" x2="15" y2="22" />
            </svg>
          </button>

          <h1 className="text-4xl indent-1 p-2 m-2 border border-border rounded-theme">
            Pipeline
          </h1>
          <nav className="flex flex-wrap gap-4 border border-border rounded-theme p-2 my-auto h-max">
            <Link className="text-text" to="/">
              Главная
            </Link>
            <Link className="text-text" to="/jobs">
              Отклики
            </Link>
            <Link className="text-text" to="/freelance">
              Фриланс
            </Link>
          </nav>
        </header>

        <main className="aspect-video min-w-full max-h-full flex flex-wrap justify-evenly gap-4 col-start-2 row-start-1 p-4">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <DataGraphResponse />
                  <DataResponse />
                  <DataFreelance />
                </>
              }
            />
            <Route
              path="/jobs"
              element={
                <div className="flex flex-col gap-y-10 md:grid md:grid-cols-[80%,20%] md:gap-x-20">
                  <div className="col-start-1 flex flex-col ">
                    <JobsResponse />
                  </div>
                  <div className="col-start-2 flex flex-col self-center gap-6  md:self-auto">
                    <DataGraphResponse />
                    <DataResponse />
                    <DataFreelance />
                  </div>
                </div>
              }
            />
            <Route
              path="/freelance"
              element={
                <div className="flex flex-col gap-y-10 md:grid md:grid-cols-[80%,20%] md:gap-x-20">
                  <div className="flex flex-col ">
                    <FreelanceOrders />
                  </div>
                  <div className="col-start-2 flex flex-col self-center gap-6 md:self-auto">
                    <DataGraphResponse />
                    <DataResponse />
                    <DataFreelance />
                  </div>
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </>
  );
}
