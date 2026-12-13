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
        className="w-min self-center p-2 bg-surface border border-primary rounded-2xl my-auto transition-all active:bg-bg"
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
        +
      </button>
    </div>
  );
}
