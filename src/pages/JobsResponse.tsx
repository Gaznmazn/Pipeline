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
        className="w-min self-center p-2 bg-surface border border-primary rounded-2xl my-auto transition-all active:bg-bg"
        onClick={() =>
          add({
            id: crypto.randomUUID(),
            title: "",
            dateSearch: "",
            statusSearch: "В ожидании",
          })
        }
      >
        +
      </button>
    </div>
  );
}
