import { useState } from "react";

export function FreelanceOrders() {
  interface Orders {
    id: string;
    title: string;
    dateSearch: string;
    statusSearch: string;
    profit: string;
  }
  // const [store, setStore] = useState<Array<Company>>([]);
  const [companySearch, setCompanySearch] = useState<Orders>({
    id: `${crypto.randomUUID}`,
    title: "",
    dateSearch: "",
    statusSearch: "",
    profit: "",
  });

  const update = <K extends keyof Orders>(field: K, value: Orders[K]) => {
    setCompanySearch((prev) => ({ ...prev, [field]: value }));
    console.log(companySearch);
  };

  return (
    <div className="flex flex-col gap-4">
      <li
        key={companySearch.id}
        className="border border-border rounded-2xl flex flex-wrap gap-2 justify-evenly p-2"
      >
        <input
          type="text"
          value={companySearch.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="Тема"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
        <input
          type="text"
          value={companySearch.dateSearch}
          onChange={(e) => update("dateSearch", e.target.value)}
          placeholder="Дата"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
        <input
          type="text"
          value={companySearch.statusSearch}
          onChange={(e) => update("statusSearch", e.target.value)}
          placeholder="Статус"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
        <input
          type="text"
          value={companySearch.statusSearch}
          onChange={(e) => update("profit", e.target.value)}
          placeholder="Заработок"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
      </li>
      <button
        type="button"
        className="w-min self-center p-2 bg-surface border border-primary rounded-2xl my-auto transition-all active:bg-bg"
      >
        +
      </button>
    </div>
  );
}

/* 
      <ul>
        {store.map((element) => (
          <li key={element.id}>
            <input
              type="text"
              value={element.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Кампания"
            />
            <input
              type="text"
              value={element.dateSearch}
              onChange={(e) => update("dateSearch", e.target.value)}
              placeholder="Дата заявки"
            />
            <input
              type="text"
              value={element.statusSearch}
              onChange={(e) => update("statusSearch", e.target.value)}
              placeholder="Статус"
            />
          </li>
        ))}
      </ul>
*/
