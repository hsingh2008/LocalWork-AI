"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useLocalWork } from "@/context/LocalWorkContext";

export function ToastContainer() {
  const { notifications, dismissNotification } = useLocalWork();

  if (notifications.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
    >
      {notifications.map((toast) => {
        const styles =
          toast.type === "success"
            ? "bg-white border-emerald-200 text-slate-800 shadow-lg shadow-emerald-950/5"
            : toast.type === "error"
            ? "bg-white border-rose-200 text-slate-800 shadow-lg shadow-rose-950/5"
            : "bg-white border-indigo-200 text-slate-800 shadow-lg shadow-indigo-950/5";

        const Icon =
          toast.type === "success"
            ? CheckCircle2
            : toast.type === "error"
            ? AlertCircle
            : Info;

        const iconColor =
          toast.type === "success"
            ? "text-emerald-600"
            : toast.type === "error"
            ? "text-rose-600"
            : "text-indigo-600";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm animate-fade-up ${styles}`}
          >
            <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${iconColor}`} />
            <p className="flex-1 leading-snug font-medium">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissNotification(toast.id)}
              className="text-slate-400 hover:text-slate-600 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
