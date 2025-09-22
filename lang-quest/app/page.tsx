import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-dvh grid grid-rows-[auto_1fr_auto]">
      <main className="row-start-2 mx-auto max-w-3xl px-6 py-16 flex flex-col items-center gap-8 text-center">
        <Image className="dark:invert" src="/next.svg" alt="LangQuest" width={140} height={30} />
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">LangQuest</h1>
        <p className="opacity-80 max-w-prose">
          AI-powered, co-op, quest-based language learning. Solve grammar locks
          with CFG→CNF→CYK parsing, pass DFA micro-checks, and coordinate over
          WebSockets & WebRTC.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/lobby" className="px-4 py-2 rounded-md bg-foreground text-background">Enter Lobby</Link>
          <Link href="/arena" className="px-4 py-2 rounded-md border">Arena Mode</Link>
          <Link href="/shadow" className="px-4 py-2 rounded-md border">Shadow Mode</Link>
        </div>
      </main>
      <footer className="row-start-3 py-6 text-center text-sm opacity-70">© {new Date().getFullYear()} LangQuest</footer>
    </div>
  );
}
