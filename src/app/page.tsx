"use client";

import { useState } from "react";
import { ArrowUpRight, Fingerprint, LockKeyhole, Menu, Radio, ScanLine, Shield, Terminal, X } from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [invite, setInvite] = useState("");
  const [notice, setNotice] = useState("");

  function submitInvite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("INVITATION GATE OFFLINE — membership services are not connected yet.");
  }

  return (
    <main className="min-h-screen overflow-hidden vinta-grain">
      <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between border-b border-white/[.08] px-5 py-5 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-3" aria-label="VINTA home">
          <span className="grid h-10 w-10 place-items-center border border-red-500/30 bg-red-950/30 text-red-300"><Fingerprint size={20}/></span>
          <span className="text-lg font-semibold tracking-[.32em]">VINTA<span className="vinta-red">.</span></span>
          <span className="hidden border-l border-white/10 pl-3 vinta-mono text-[9px] uppercase tracking-[.2em] text-neutral-600 sm:inline">Private network / 01</span>
        </a>
        <nav className="hidden items-center gap-8 vinta-mono text-[10px] uppercase tracking-[.18em] text-neutral-500 md:flex">
          <a href="#manifesto" className="transition hover:text-white">Manifesto</a>
          <a href="#access" className="transition hover:text-white">Access</a>
          <a href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer" className="transition hover:text-white">Source <ArrowUpRight className="ml-1 inline" size={12}/></a>
        </nav>
        <a href="#access" className="hidden border border-red-500/40 px-4 py-2.5 vinta-mono text-[10px] uppercase tracking-[.16em] text-red-200 transition hover:bg-red-950/40 md:block">Request entry ↗</a>
        <button className="border border-white/10 p-2 text-neutral-400 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
      </header>

      {menuOpen && <div className="relative z-20 mx-5 border border-white/10 bg-black p-5 vinta-mono text-xs uppercase tracking-widest md:hidden"><a className="block py-3" href="#manifesto" onClick={() => setMenuOpen(false)}>Manifesto</a><a className="block py-3" href="#access" onClick={() => setMenuOpen(false)}>Access</a><a className="block py-3" href="https://github.com/masterboy141/VINTA">Source</a></div>}

      <section className="mx-auto grid min-h-[690px] max-w-[1440px] items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-12 lg:py-28">
        <div>
          <div className="mb-9 flex items-center gap-3 vinta-mono text-[10px] uppercase tracking-[.2em] text-neutral-500"><span className="signal-pulse h-1.5 w-1.5 rounded-full bg-red-500"/> Network status / concept build <span className="text-neutral-700">—</span> 0x01</div>
          <h1 className="max-w-4xl text-6xl font-semibold leading-[.94] tracking-[-.065em] sm:text-7xl lg:text-[6.7rem]">NOT FOR<br/><span className="text-neutral-500">EVERY</span><span className="vinta-red">ONE.</span></h1>
          <p className="mt-9 max-w-lg text-sm leading-7 text-neutral-400 sm:text-base">A closed room for open conversations. No phone-number directory. No public member list. Just your chosen handle and the people invited inside.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#access" className="inline-flex items-center justify-center gap-3 bg-[#c33b32] px-7 py-4 vinta-mono text-[11px] font-bold uppercase tracking-[.15em] text-white transition hover:bg-[#df4b40]">Enter with invitation <ArrowUpRight size={15}/></a>
            <a href="#manifesto" className="inline-flex items-center justify-center gap-3 border border-white/15 px-7 py-4 vinta-mono text-[11px] uppercase tracking-[.15em] text-neutral-300 transition hover:border-white/35 hover:bg-white/[.04]">Read the protocol <Terminal size={14}/></a>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 border-y border-white/10 py-5">
            <div><div className="vinta-mono text-[9px] uppercase tracking-widest text-neutral-600">Identity</div><div className="mt-2 text-xs text-neutral-300">Pseudonymous</div></div>
            <div className="border-x border-white/10 px-4"><div className="vinta-mono text-[9px] uppercase tracking-widest text-neutral-600">Entry</div><div className="mt-2 text-xs text-neutral-300">Invite only</div></div>
            <div className="pl-4"><div className="vinta-mono text-[9px] uppercase tracking-widest text-neutral-600">Build</div><div className="mt-2 text-xs text-red-300">In progress</div></div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[510px]">
          <div className="absolute -inset-10 bg-red-950/20 blur-[90px]"/>
          <div className="relative border border-white/15 bg-[#090909]/90 shadow-2xl shadow-black">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 vinta-mono text-[9px] uppercase tracking-[.18em] text-neutral-500"><span className="flex items-center gap-2"><ScanLine size={13}/> Terminal / access node</span><span>VT—001</span></div>
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center justify-between"><div className="vinta-mono text-[10px] text-neutral-500">SESSION PREVIEW</div><span className="border border-amber-500/20 bg-amber-950/20 px-2 py-1 vinta-mono text-[9px] text-amber-300">DEMO DATA</span></div>
              <div className="border-l-2 border-red-500/70 pl-4"><div className="vinta-mono text-[10px] text-neutral-600">CHANNEL / 001</div><div className="mt-2 text-xl font-medium tracking-tight">The campus room</div><div className="mt-1 vinta-mono text-[10px] text-neutral-600">GENERAL TRANSMISSION</div></div>
              <div className="space-y-4 py-3">
                <div className="flex gap-3"><span className="vinta-mono text-[10px] text-red-400">N_</span><div><div className="vinta-mono text-[9px] text-neutral-600">northstar / 10:42</div><p className="mt-1 text-sm text-neutral-300">Anyone got today's lecture notes? 📚</p></div></div>
                <div className="flex gap-3"><span className="vinta-mono text-[10px] text-neutral-500">O_</span><div><div className="vinta-mono text-[9px] text-neutral-600">orbit / 10:43</div><p className="mt-1 text-sm text-neutral-300">I'll drop them here after class.</p></div></div>
                <div className="flex gap-3"><span className="vinta-mono text-[10px] text-neutral-500">M_</span><div><div className="vinta-mono text-[9px] text-neutral-600">moonlit / 10:44</div><p className="mt-1 text-sm text-neutral-300">You're a legend. 🖤</p></div></div>
              </div>
              <div className="flex items-center gap-3 border border-white/10 bg-white/[.025] px-4 py-3"><Radio size={14} className="text-red-400"/><span className="vinta-mono text-[9px] uppercase tracking-wider text-neutral-500">Illustrative traffic only — no live messages</span></div>
            </div>
            <div className="flex justify-between border-t border-white/10 px-5 py-3 vinta-mono text-[9px] text-neutral-700"><span>ENCRYPTION: NOT YET ACTIVE</span><span>BUILD 0.1.0</span></div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden border border-white/10 bg-black px-4 py-3 vinta-mono text-[9px] uppercase tracking-widest text-neutral-500 sm:block"><span className="vinta-red">●</span> Access is controlled</div>
        </div>
      </section>

      <section id="manifesto" className="border-y border-white/10 bg-white/[.018]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:px-12">
          <div><div className="vinta-mono text-[10px] uppercase tracking-[.22em] text-red-400">/ 01 — Manifesto</div><h2 className="mt-5 max-w-sm text-4xl font-semibold leading-tight tracking-[-.04em]">A different kind of campus signal.</h2></div>
          <div className="max-w-2xl space-y-5 text-sm leading-7 text-neutral-400"><p>Your identity is the handle you choose. Membership is granted, not broadcast. Conversations belong to the people in the room.</p><p>VINTA is being built with privacy as an engineering requirement, not a visual effect. The interface may look like a hidden terminal; the actual access controls, encryption and safety systems must earn that trust in code.</p><div className="flex flex-wrap gap-3 pt-3 vinta-mono text-[9px] uppercase tracking-widest text-neutral-500"><span className="border border-white/10 px-3 py-2">No phone signup planned</span><span className="border border-white/10 px-3 py-2">Invite controlled</span><span className="border border-white/10 px-3 py-2">Security under development</span></div></div>
        </div>
      </section>

      <section id="access" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl border border-white/15 bg-[#0c0c0b]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 vinta-mono text-[9px] uppercase tracking-[.2em] text-neutral-500"><span className="flex items-center gap-2"><LockKeyhole size={13}/> Invitation gateway</span><span>AUTH / 01</span></div>
          <div className="p-6 sm:p-10">
            <div className="vinta-mono text-[10px] uppercase tracking-[.2em] text-red-400">Restricted access</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">You need an invitation.</h2>
            <p className="mt-3 text-sm leading-7 text-neutral-500">Enter a one-time access code issued by a VINTA administrator. The invitation service is not connected in this build yet.</p>
            <form onSubmit={submitInvite} className="mt-8 space-y-3">
              <label htmlFor="invite" className="vinta-mono text-[9px] uppercase tracking-[.18em] text-neutral-500">Access token</label>
              <input id="invite" value={invite} onChange={(event) => setInvite(event.target.value)} placeholder="XXXX-XXXX-XXXX" autoComplete="off" className="w-full border border-white/15 bg-black px-4 py-4 vinta-mono text-sm tracking-[.12em] text-white outline-none placeholder:text-neutral-700 focus:border-red-500/60"/>
              <button className="flex w-full items-center justify-between bg-[#b9342d] px-5 py-4 vinta-mono text-[10px] font-bold uppercase tracking-[.18em] text-white transition hover:bg-[#d34238]" type="submit"><span>Validate invitation</span><ArrowUpRight size={15}/></button>
            </form>
            {notice && <p role="status" className="mt-4 border border-red-500/20 bg-red-950/20 p-3 vinta-mono text-[10px] leading-5 text-red-200">{notice}</p>}
            <p className="mt-5 vinta-mono text-[9px] leading-5 text-neutral-700">NOTICE: THIS GATE IS A FRONTEND PREVIEW. NO CODE IS VALIDATED OR STORED.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 vinta-mono text-[9px] uppercase tracking-[.16em] text-neutral-700 sm:flex-row"><span className="tracking-[.3em] text-neutral-400">VINTA / PRIVATE NETWORK</span><span>Prototype 0.1.0 · Not production ready</span><a href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer" className="hover:text-white">Source repository ↗</a></div>
      </footer>
    </main>
  );
}
