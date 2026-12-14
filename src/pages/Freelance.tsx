import { FreelanceOrdersData } from "./FreelanceData";
import { FreelanceStore } from "../stores/FreelanceOrders";

export function FreelanceOrders() {
  const store = FreelanceStore((s) => s.response);
  const add = FreelanceStore((s) => s.add);

  if (store.length === 0) {
    add({
      id: crypto.randomUUID(),
      title: "",
      dateOrder: "",
      statusOrder: "В разработке",
      profit: "",
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <FreelanceOrdersData />

      <button
        type="button"
        className="w-min self-center p-2 bg-surface border border-border rounded-2xl my-auto transition-all active:bg-bg hover:bg-black/5"
        onClick={() =>
          add({
            id: crypto.randomUUID(),
            title: "",
            dateOrder: "",
            statusOrder: "В разработке",
            profit: "",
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
