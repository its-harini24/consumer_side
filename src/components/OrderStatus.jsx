import { Check, Circle, CookingPot, PackageCheck, ReceiptText, ShoppingBag } from "lucide-react";

export const orderSteps = [
  { key: "placed", label: "Order Placed", note: "We’ve received your order", icon: ReceiptText },
  { key: "confirmed", label: "Order Confirmed", note: "Kitchen accepted your ticket", icon: Check },
  { key: "preparing", label: "Preparing Your Food", note: "Freshly cooking & hot-packing", icon: CookingPot },
  { key: "ready", label: "Ready for Pickup", note: "Waiting at the express counter", icon: PackageCheck },
  { key: "collected", label: "Completed", note: "Collected — enjoy your meal!", icon: ShoppingBag },
];

const statusPosition = Object.fromEntries(orderSteps.map((step, index) => [step.key, index]));

export default function OrderStatus({ status, counter = "02" }) {
  const activePosition = statusPosition[status] ?? 0;
  const progressPercent = (activePosition / (orderSteps.length - 1)) * 100;

  return (
    <div className="timeline">
      <div className="timeline-track" aria-hidden="true">
        <div
          className="timeline-track-fill"
          style={{ height: `${progressPercent}%` }}
        />
      </div>

      {orderSteps.map((step, index) => {
        const Icon = step.icon;
        const complete = index < activePosition || (status === "collected" && index === activePosition);
        const active = index === activePosition && status !== "collected";
        const note =
          step.key === "ready" ? `Head to Counter #${counter}` : step.note;

        return (
          <div
            className={`timeline-step${complete ? " complete" : ""}${active ? " current" : ""}`}
            key={step.key}
          >
            <div className="timeline-marker">
              {complete ? (
                <Check size={16} />
              ) : active ? (
                <Icon size={16} />
              ) : (
                <Circle size={11} />
              )}
            </div>
            <div className="timeline-copy">
              <strong>{step.label}</strong>
              <span>{note}</span>
            </div>
            {active && <span className="status-live">LIVE STEP</span>}
            {complete && <span className="status-done">DONE</span>}
          </div>
        );
      })}
    </div>
  );
}
