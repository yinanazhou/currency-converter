import { useEffect, useState } from "react";

interface Props {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onDismiss, 300); // wait for fade-out
      }, 1000);
      return () => clearTimeout(timer);
    }
    setVisible(false);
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
