import { useEffect } from "react";
import { FreelanceStore } from "../stores/FreelanceOrders";
import type { Orders } from "../types/types";

export function FreelanceOrdersData() {
  const store = FreelanceStore((s) => s.response);
  useEffect(() => {}, [store]);

  const update = <K extends keyof Orders>(
    id: string,
    key: K,
    value: string | number,
  ) => {
    FreelanceStore.setState((state) => ({
      response: state.response.map((item) =>
        item.id === id ? { ...item, [key]: value } : item,
      ),
    }));
  };

  return (
    <ul className="flex flex-col gap-4">
      {store.map((element) => (
        <li
          className="border border-border rounded-2xl flex flex-wrap gap-2 justify-evenly p-2"
          key={element.id}
        >
          <input
            type="text"
            value={element.title}
            onChange={(e) => update(element.id, "title", e.target.value)}
            placeholder="Заказчик"
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          />
          <input
            type="text"
            value={element.dateOrder}
            onChange={(e) => update(element.id, "dateOrder", e.target.value)}
            placeholder="Дата заявки"
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          />
          <select
            value={element.statusOrder}
            onChange={(e) => update(element.id, "statusOrder", e.target.value)}
            className="my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          >
            <option>В разработке</option>
            <option>Выполнено</option>
          </select>
          <input
            type="number"
            min={0}
            value={element.profit}
            onChange={(e) => update(element.id, "profit", +e.target.value)}
            placeholder="Заработок"
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          />
          <button
            type="button"
            className="transition hover:bg-black/10 border border-border rounded-2xl p-2"
            onClick={() => FreelanceStore.getState().remove(element)}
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
        </li>
      ))}
    </ul>
  );
}
