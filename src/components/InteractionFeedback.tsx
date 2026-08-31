import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type InteractionFeedbackContextValue = {
  showNotice: (message: string) => void;
};

const InteractionFeedbackContext = createContext<InteractionFeedbackContextValue | null>(null);

export function InteractionFeedbackProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showNotice = useCallback((nextMessage: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMessage(nextMessage);
    setVisible(true);
    timerRef.current = setTimeout(() => setVisible(false), 2600);
  }, []);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const value = useMemo(() => ({ showNotice }), [showNotice]);

  return (
    <InteractionFeedbackContext.Provider value={value}>
      {children}
      <div
        className={visible ? "interaction-toast interaction-toast--visible" : "interaction-toast"}
        role="status"
        aria-live="polite"
      >
        {message}
      </div>
    </InteractionFeedbackContext.Provider>
  );
}

export function useInteractionFeedback() {
  const context = useContext(InteractionFeedbackContext);
  if (!context) throw new Error("useInteractionFeedback must be used inside InteractionFeedbackProvider");
  return context;
}
