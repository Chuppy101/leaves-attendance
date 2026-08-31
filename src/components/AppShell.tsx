import type { ReactNode } from "react";

import { InteractionFeedbackProvider } from "./InteractionFeedback";
import { Sidebar } from "./Sidebar";

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <InteractionFeedbackProvider>
      <div className="app-shell">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </InteractionFeedbackProvider>
  );
}
