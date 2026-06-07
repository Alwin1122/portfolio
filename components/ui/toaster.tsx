"use client";

import * as React from "react";
import * as Toast from "@radix-ui/react-toast";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

interface ToastData {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "error";
}

const ToastContext = React.createContext<{
  toast: (data: Omit<ToastData, "id">) => void;
}>({ toast: () => {} });

export function useToast() {
  return React.useContext(ToastContext);
}

export function Toaster({ children }: { children?: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastData[]>([]);

  const toast = React.useCallback((data: Omit<ToastData, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...data, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <Toast.Provider swipeDirection="right">
        {toasts.map((t) => (
          <Toast.Root
            key={t.id}
            className={cn(
              "fixed bottom-6 right-6 z-50 flex items-start gap-3 rounded-2xl border border-border bg-cream p-4 shadow-lg",
              "data-[state=open]:animate-in data-[state=closed]:animate-out",
              "data-[swipe=end]:animate-out data-[state=closed]:fade-out-80",
              "data-[state=open]:slide-in-from-bottom-4"
            )}
            open
          >
            <div className="flex-1">
              <Toast.Title className="text-sm font-sans font-medium text-charcoal">
                {t.title}
              </Toast.Title>
              {t.description && (
                <Toast.Description className="text-xs text-muted mt-1">
                  {t.description}
                </Toast.Description>
              )}
            </div>
            <Toast.Close className="text-muted hover:text-charcoal transition-colors">
              <X className="h-4 w-4" />
            </Toast.Close>
          </Toast.Root>
        ))}
        <Toast.Viewport />
      </Toast.Provider>
    </ToastContext.Provider>
  );
}
