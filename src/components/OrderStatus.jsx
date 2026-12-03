import { Check, Circle, CookingPot, PackageCheck, ReceiptText, ShoppingBag } from "lucide-react";

export const orderSteps = [
  { key: "placed", label: "Order Placed", note: "We’ve received your order", icon: ReceiptText },
  { key: "confirmed", label: "Order Confirmed", note: "Restaurant confirmed your order", icon: Check },
  { key: "preparing", label: "Preparing Your Food", note: "Freshly preparing your picks", icon: CookingPot },
  { key: "ready", label: "Ready for Pickup", note: "Head to counter 02", icon: PackageCheck },
  { key: "collected", label: "Collected", note: "Enjoy your meal!", icon: ShoppingBag },
];

const statusPosition = Object.fromEntries(orderSteps.map((step, index) => [step.key, index]));

export default function OrderStatus({ status }) {
  const activePosition = statusPosition[status] ?? 0;
  return (
    <div className="timeline">
      {orderSteps.map((step, index) => {
        const Icon = step.icon;
        const complete = index < activePosition;
        const active = index === activePosition;
        return (
          <div className={`timeline-step${complete ? " complete" : ""}${active ? " current" : ""}`} key={step.key}>
            <div className="timeline-marker">
              {complete ? <Check size={16} /> : active ? <Icon size={16} /> : <Circle size={12} />}
            </div>
            <div className="timeline-copy">
              <strong>{step.label}</strong>
              <span>{step.note}</span>
            </div>
            {active && <span className="status-live">CURRENT</span>}
          </div>
        );
      })}
    </div>
  );
}
