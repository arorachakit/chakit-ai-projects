import { ReactNode } from "react";
import Sidebar from "@/components/Sidebar";
import RQProvider from "@/components/RQProvider";
import FloatingCallWidget from "@/components/FloatingCallWidget";

const DEFAULT_ASSISTANT_ID = process.env.NEXT_PUBLIC_DEFAULT_ASSISTANT_ID || "";

export default function DashLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen" style={{ background: "var(--cup-bg)" }}>
      <Sidebar />
      <RQProvider>
        <main className="flex-1 min-w-0 px-4 pt-6 pb-28 sm:px-6 lg:p-10 max-w-[1280px] mx-auto w-full">
          {children}
        </main>
        <FloatingCallWidget assistantId={DEFAULT_ASSISTANT_ID} />
      </RQProvider>
    </div>
  );
}
