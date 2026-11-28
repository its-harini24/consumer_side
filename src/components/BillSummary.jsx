import { Info, Tag } from "lucide-react";

export function calculateBill(subtotal, couponCode = "") {
  const discount = couponCode.trim().toUpperCase() === "SKIPTHELINE" && subtotal >= 250 ? 40 : 0;
  const packing = subtotal > 0 ? 15 : 0;
  const taxes = subtotal > 0 ? Math.round(subtotal * 0.054) : 0;
  return {
    subtotal,
    packing,
    taxes,
    discount,
    total: Math.max(0, subtotal + packing + taxes - discount),
  };
}

export default function BillSummary({ subtotal, couponCode = "", compact = false }) {
  const bill = calculateBill(subtotal, couponCode);
  return (
    <section className={`bill-card${compact ? " compact" : ""}`}>
      <h2>Bill Summary</h2>
      <div className="bill-row"><span>Item Total</span><strong>₹{bill.subtotal}</strong></div>
      <div className="bill-row"><span>Express Hot-Packing Fee <Info size={13} /></span><strong>₹{bill.packing}</strong></div>
      <div className="bill-row"><span>Taxes & Restaurant Charges</span><strong>₹{bill.taxes}</strong></div>
      {bill.discount > 0 && (
        <div className="discount-row">
          <span><Tag size={14} /> {couponCode.toUpperCase()} Applied</span>
          <strong>−₹{bill.discount}</strong>
        </div>
      )}
      <div className="bill-total">
        <span><strong>To Pay</strong><small>{bill.discount > 0 ? `You saved ₹${bill.discount}` : "Total payable"}</small></span>
        <strong>₹{bill.total}</strong>
      </div>
    </section>
  );
}
