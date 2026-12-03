import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useToast } from "../context/ToastContext.jsx";

export default function ToastContainer() {
  const { toasts, dismissToast } = useToast();

  if (!toasts.length) return null;

  return (
    <div className="toast-stack" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((toast) => {
        const Icon =
          toast.type === "error"
            ? AlertCircle
            : toast.type === "info"
              ? Info
              : CheckCircle2;

        return (
          <div key={toast.id} className={`toast-item toast-${toast.type}`}>
            <Icon size={17} className="toast-icon" />
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
