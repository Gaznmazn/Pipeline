import { useEffect } from "react";
import { JobsResponseStore } from "../stores/JobsResponse";
import type { Company } from "../types/types";

export function JobsResponseData() {
  const store = JobsResponseStore((s) => s.response);

  useEffect(() => {}, [store]);

  const update = <K extends keyof Company>(
    id: string,
    key: K,
    value: string,
  ) => {
    JobsResponseStore.setState((state) => ({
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
            placeholder="Кампания"
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          />
          <input
            type="text"
            value={element.dateSearch}
            onChange={(e) => update(element.id, "dateSearch", e.target.value)}
            placeholder="Дата заявки"
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          />
          <select
            value={element.statusSearch}
            onChange={(e) => update(element.id, "statusSearch", e.target.value)}
            className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
          >
            <option>В ожидании</option>
            <option>Провалено</option>
            <option>Успех</option>
          </select>
        </li>
      ))}
    </ul>
  );
}
