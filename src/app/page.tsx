"use client";

import { useState } from "react";
import {
  ArrowRight, LockKeyhole, ShieldCheck, Users, MessageCircle,
  Image as ImageIcon, Fingerprint, Sparkles, Menu, X, Github
} from "lucide-react";

const principles = [
  {
    icon: LockKeyhole,
    title: "Private by design",
    body: "Built around pseudonymous identities and data minimisation. Encryption is planned, not yet active in this scaffold.",
  },
  {
    icon: Users,
    title: "A space for your people",
    body: "An invite-only college community, with membership controls at the centre of the experience.",
  },
  {
    icon: MessageCircle,
    title: "Conversation, your way",
    body: "The roadmap includes group chat, replies, reactions and rich media sharing.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [invite, setInvite] = useState("");

  function submitInvite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Invitation validation will be connected to the backend in Phase 2/3.
    // Do not accept or store invitation codes in this frontend-only scaffold.
    setInvite("");
    window.alert("Invitation validation is not connected yet. This is a Phase 1 preview.");
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-10">
        <a href="#" className="flex items-center gap-3" aria-label="VINTA home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200 shadow-glow">
            <Fingerprint size={21} />
          </span>
          <span className="text-xl font-semibold tracking-[.18em]">VINTA</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a className="transition hover:text-white" href="#about">About</a>
          <a className="transition hover:text-white" href="#principles">Privacy principles</a>
          <a className="transition hover:text-white" href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer">GitHub <Github className="ml-1 inline" size={14}/></a>
        </nav>
        <a href="#join" className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-5 py-2.5 text-sm font-medium transition hover:border-violet-300/40 hover:bg-violet-400/10 md:flex">
          Have an invite? <ArrowRight size={15}/>
        </a>
        <button className="rounded-xl border border-white/10 p-2 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X/> : <Menu/>}
        </button>
      </header>

      {menuOpen && (
        <div className="mx-6 rounded-2xl border border-white/10 bg-panel p-5 md:hidden">
          <a className="block py-2 text-slate-300" href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a className="block py-2 text-slate-300" href="#principles" onClick={() => setMenuOpen(false)}>Privacy principles</a>
          <a className="block py-2 text-slate-300" href="https://github.com/masterboy141/VINTA">GitHub</a>
        </div>
      )}

      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:px-10 lg:pb-32 lg:pt-24">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[.07] px-4 py-2 text-xs font-medium tracking-wide text-violet-200">
            <Sparkles size={14}/> YOUR COLLEGE. YOUR CORNER.
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-.055em] sm:text-6xl lg:text-[4.65rem]">
            College life,
            <span className="block bg-gradient-to-r from-violet-300 via-indigo-200 to-cyan-200 bg-clip-text text-transparent">without the noise.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            A private, pseudonymous space for your college community. Talk freely, share moments and stay connected — without putting your phone number on display.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#join" className="inline-flex items-center justify-center gap-3 rounded-full bg-violet-300 px-7 py-4 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5 hover:bg-violet-200">
              Join with an invitation <ArrowRight size={17}/>
            </a>
            <a href="#about" className="inline-flex items-center justify-center rounded-full border border-white/10 px-7 py-4 text-sm font-medium text-slate-300 transition hover:bg-white/[.05]">
              Explore VINTA
            </a>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-cyan-200"/> No phone-number signup planned</span>
            <span className="inline-flex items-center gap-2"><Users size={15} className="text-violet-200"/> Invitation-only concept</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute -inset-8 rounded-[3rem] bg-violet-500/10 blur-3xl"/>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#0e1320]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-5">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-400/30 to-cyan-300/20 text-violet-100"><Users size={20}/></div>
                <div><div className="font-medium">The campus room</div><div className="mt-1 text-xs text-slate-500">A preview of the experience</div></div>
              </div>
              <span className="rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-amber-200">Preview</span>
            </div>
            <div className="space-y-5 py-7">
              <div className="flex gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan-300/15 text-xs text-cyan-100">N</div>
                <div><div className="mb-2 text-xs text-slate-500">northstar <span className="ml-2">10:42</span></div><div className="rounded-2xl rounded-tl-sm border border-white/[.07] bg-white/[.045] px-4 py-3 text-sm text-slate-200">Anyone got the notes from today&apos;s lecture? 📚</div></div>
              </div>
              <div className="flex justify-end gap-3">
                <div><div className="mb-2 text-right text-xs text-slate-500">orbit <span className="ml-2">10:43</span></div><div className="rounded-2xl rounded-tr-sm border border-violet-300/15 bg-violet-400/10 px-4 py-3 text-sm text-violet-100">I&apos;ll share them here! ✨</div></div>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-300/15 text-xs text-violet-100">O</div>
              </div>
              <div className="flex gap-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-rose-300/15 text-xs text-rose-100">M</div>
                <div><div className="mb-2 text-xs text-slate-500">moonlit <span className="ml-2">10:44</span></div><div className="rounded-2xl rounded-tl-sm border border-white/[.07] bg-white/[.045] px-4 py-3 text-sm text-slate-200">Legend. Thank you 🙌</div><div className="mt-2 flex gap-2"><span className="rounded-full border border-white/10 px-2 py-1 text-xs">❤️ 3</span><span className="rounded-full border border-white/10 px-2 py-1 text-xs">🙌 2</span></div></div>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/[.08] bg-black/20 p-3 text-sm text-slate-600">
              <ImageIcon size={18}/><span className="flex-1">Messaging preview — not connected</span><span className="text-lg">☺</span>
            </div>
            <p className="mt-4 text-center text-[10px] leading-5 text-slate-600">Illustrative interface only. Messages shown are fictional; sending and encryption are not implemented.</p>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-white/[.06] bg-white/[.018]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-3 lg:px-10">
          <div className="lg:col-span-1"><p className="text-xs font-semibold tracking-[.2em] text-violet-300">THE IDEA</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">A little more freedom. A little more control.</h2></div>
          <p className="max-w-3xl text-sm leading-8 text-slate-400 lg:col-span-2">VINTA is being designed for the conversations that make campus life. It starts with a simple principle: your classmates do not need your phone number to know you by your chosen username. We are building the safeguards and cryptography deliberately, and will not describe a feature as secure until it has been implemented and tested.</p>
        </div>
      </section>

      <section id="principles" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-2xl"><p className="text-xs font-semibold tracking-[.2em] text-cyan-200">BUILT WITH INTENTION</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">The principles behind the platform.</h2><p className="mt-4 leading-7 text-slate-400">The foundation we want to get right before real students depend on it.</p></div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, body }) => (
            <article key={title} className="rounded-3xl border border-white/[.08] bg-white/[.025] p-7 transition hover:-translate-y-1 hover:border-violet-300/20">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-violet-300/15 bg-violet-300/[.07] text-violet-200"><Icon size={21}/></div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="join" className="mx-6 mb-24 rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-400/[.12] via-[#121625] to-cyan-300/[.05] px-6 py-14 sm:mx-auto sm:max-w-5xl sm:px-12">
        <div className="mx-auto max-w-xl text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-violet-200/20 bg-violet-200/10 text-violet-100"><LockKeyhole/></div>
          <h2 className="mt-6 text-3xl font-semibold tracking-tight">Your invite opens the door.</h2>
          <p className="mt-4 text-sm leading-7 text-slate-400">VINTA is planned as an invite-only community. Invitation validation will be connected when the account and membership backend is ready.</p>
          <form onSubmit={submitInvite} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="invite">Invitation code</label>
            <input id="invite" value={invite} onChange={(e) => setInvite(e.target.value)} placeholder="Enter invitation code" className="min-w-0 flex-1 rounded-full border border-white/10 bg-black/25 px-6 py-4 text-sm text-white outline-none placeholder:text-slate-600 focus:border-violet-300/50" />
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-violet-100">Continue <ArrowRight size={16}/></button>
          </form>
          <p className="mt-4 text-xs text-slate-600">Preview only — no invitation code is validated or stored.</p>
        </div>
      </section>

      <footer className="border-t border-white/[.06] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-600 sm:flex-row">
          <div className="flex items-center gap-2"><Fingerprint size={16}/> <span className="font-semibold tracking-[.18em] text-slate-400">VINTA</span><span>© {new Date().getFullYear()}</span></div>
          <span>Built around privacy. Still under development.</span>
          <a href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-white"><Github size={14}/> Source on GitHub</a>
        </div>
      </footer>
    </main>
  );
}
