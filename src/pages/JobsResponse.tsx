import { useState } from "react";

export function JobsResponse() {
  interface Company {
    id: string;
    title: string;
    dateSearch: string;
    statusSearch: string;
  }
  // const [store, setStore] = useState<Array<Company>>([]);
  const [companySearch, setCompanySearch] = useState<Company>({
    id: `${crypto.randomUUID}`,
    title: "",
    dateSearch: "",
    statusSearch: "",
  });

  const update = <K extends keyof Company>(field: K, value: Company[K]) => {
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
          placeholder="Кампания"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
        <input
          type="text"
          value={companySearch.dateSearch}
          onChange={(e) => update("dateSearch", e.target.value)}
          placeholder="Дата заявки"
          className="indent-2 my-auto border bg-surface border-primary rounded-2xl p-2 outline-none focus:scale-110 transition-all"
        />
        <input
          type="text"
          value={companySearch.statusSearch}
          onChange={(e) => update("statusSearch", e.target.value)}
          placeholder="Статус"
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
