import { JobsResponseData } from "./JobsResponseData";
import { JobsResponseStore } from "../stores/JobsResponse";

export function JobsResponse() {
  const add = JobsResponseStore((s) => s.add);
  const store = JobsResponseStore((s) => s.response);

  if (store.length === 0) {
    add({
      id: crypto.randomUUID(),
      title: "",
      dateSearch: "",
      statusSearch: "В ожидании",
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <JobsResponseData />

      <button
        type="button"
        className="w-min self-center p-2 bg-surface border border-border rounded-2xl m-auto transition-all active:bg-bg hover:bg-black/5"
        onClick={() =>
          add({
            id: crypto.randomUUID(),
            title: "",
            dateSearch: "",
            statusSearch: "В ожидании",
          })
        }
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            d="M12 5v14M5 12h14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
}
