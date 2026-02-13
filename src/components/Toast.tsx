import { useEffect, useState } from "react";

interface Props {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: Props) {
  const [visible, setVisible] = useState(false);
  const [prevMessage, setPrevMessage] = useState<string | null>(null);

  // Adjust state during render instead of synchronously in useEffect
  if (message !== prevMessage) {
    setPrevMessage(message);
    setVisible(!!message);
  }

  useEffect(() => {
    if (message) {
      let fadeTimer: ReturnType<typeof setTimeout>;
      const timer = setTimeout(() => {
        setVisible(false);
        fadeTimer = setTimeout(onDismiss, 300);
      }, 1000);
      return () => {
        clearTimeout(timer);
        clearTimeout(fadeTimer);
      };
    }
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      className={`fixed top-4 right-4 z-50 px-4 py-3 bg-amber-600 text-white rounded-lg shadow-lg transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {message}
    </div>
  );
}
