/** Shared page frame for sub-routes, matching the home page's column and spacing. */
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="rise relative mx-auto w-full max-w-[96%] sm:max-w-2xl lg:max-w-3xl xl:max-w-4xl px-4 sm:px-6 pt-24 sm:pt-28 pb-[max(5rem,env(safe-area-inset-bottom))] min-h-screen outline-none"
    >
      {children}
    </main>
  );
}

export const headingBoxClass =
  "w-fit rounded-none px-4 py-2 text-xl font-semibold bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white shadow-sm";
