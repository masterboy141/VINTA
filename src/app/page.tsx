"use client";

import { useState } from "react";
import { ArrowUpRight, LockKeyhole, Menu, Radio, ScanLine, Terminal, X } from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [invite, setInvite] = useState("");
  const [notice, setNotice] = useState("");

  function submitInvite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("INVITATION VALIDATION IS NOT AVAILABLE YET. NO CODE WAS SENT OR STORED.");
  }

  return (
    <main className="min-h-screen overflow-hidden vinta-grain">
      <header className="relative z-10 mx-auto flex max-w-[1360px] items-center justify-between border-b border-white/[.075] px-5 py-6 sm:px-8 lg:px-12">
        <a href="/" aria-label="VINTA home" className="text-[21px] font-semibold tracking-[.24em] text-[#eef2fa]">VINTA<span className="text-[#7196ff]">.</span></a>
        <nav className="hidden items-center gap-9 text-[11px] tracking-wide text-[#929baa] md:flex">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#access" className="transition hover:text-white">Access</a>
          <a href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer" className="transition hover:text-white">Source <ArrowUpRight className="ml-1 inline" size={12}/></a>
        </nav>
        <a href="#access" className="hidden border border-[#577ee0]/45 px-4 py-2.5 text-[11px] font-medium text-[#a9beff] transition hover:border-[#82a4ff] hover:bg-[#4778f5]/10 md:block">Enter with invite</a>
        <button className="border border-white/10 p-2 text-neutral-400 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X size={18}/> : <Menu size={18}/>}</button>
      </header>

      {menuOpen && <div className="relative z-20 mx-5 border border-white/10 bg-[#0c111b] p-5 text-xs tracking-wide md:hidden"><a className="block py-3" href="#about" onClick={() => setMenuOpen(false)}>About</a><a className="block py-3" href="#access" onClick={() => setMenuOpen(false)}>Access</a><a className="block py-3" href="https://github.com/masterboy141/VINTA">Source</a></div>}

      <section className="mx-auto grid min-h-[670px] max-w-[1360px] items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:py-24">
        <div>
          <div className="mb-8 flex items-center gap-3 vinta-mono text-[9px] uppercase tracking-[.2em] text-[#8390a4]"><span className="signal-pulse h-1.5 w-1.5 rounded-full bg-[#7196ff]"/> VINTA / PRIVATE CAMPUS NETWORK <span className="text-[#4a5568]">—</span> 001</div>
          <h1 className="max-w-4xl text-[3.8rem] font-semibold leading-[.98] tracking-[-.075em] sm:text-7xl lg:text-[6.25rem]">A quieter place<br/><span className="text-[#718096]">to speak</span> <span className="text-[#789aff]">freely.</span></h1>
          <p className="mt-8 max-w-[470px] text-[14px] leading-7 text-[#a0aaba] sm:text-[15px]">A private group for the people who belong in it. Join by invitation, choose a handle, and keep your phone number out of the room.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#access" className="inline-flex items-center justify-center gap-3 bg-[#4778f5] px-6 py-4 text-[12px] font-semibold text-white transition hover:bg-[#5d89ff]">Use an invitation <ArrowUpRight size={15}/></a>
            <a href="#about" className="inline-flex items-center justify-center gap-3 border border-white/[.14] px-6 py-4 text-[12px] text-[#c4ccda] transition hover:border-white/30 hover:bg-white/[.035]">How VINTA works <Terminal size={14}/></a>
          </div>
          <div className="mt-12 grid max-w-[470px] grid-cols-3 border-y border-white/[.09] py-5">
            <div><div className="vinta-mono text-[9px] uppercase tracking-widest text-[#657187]">Identity</div><div className="mt-2 text-[12px] text-[#d4dbe7]">Your handle</div></div>
            <div className="border-x border-white/[.09] px-4"><div className="vinta-mono text-[9px] uppercase tracking-widest text-[#657187]">Membership</div><div className="mt-2 text-[12px] text-[#d4dbe7]">By invitation</div></div>
            <div className="pl-4"><div className="vinta-mono text-[9px] uppercase tracking-widest text-[#657187]">Status</div><div className="mt-2 text-[12px] text-[#9db5ff]">In development</div></div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="absolute -inset-8 bg-[#244b9d]/20 blur-[90px]"/>
          <div className="relative border border-[#52627d]/35 bg-[#0d131e]/95 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-4 vinta-mono text-[9px] uppercase tracking-[.16em] text-[#78869c]"><span className="flex items-center gap-2"><ScanLine size={13}/> Room preview</span><span>V / 001</span></div>
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center justify-between"><div className="vinta-mono text-[9px] uppercase tracking-[.16em] text-[#77849a]">A glimpse inside</div><span className="border border-[#6e8fe0]/25 bg-[#4778f5]/[.08] px-2 py-1 vinta-mono text-[8px] text-[#9bb4ff]">ILLUSTRATION</span></div>
              <div className="border-l-2 border-[#668cf8] pl-4"><div className="vinta-mono text-[9px] text-[#738099]">GENERAL / CAMPUS</div><div className="mt-2 text-xl font-medium tracking-tight">The common room</div><div className="mt-1 text-[10px] text-[#718096]">A place for everyday conversation</div></div>
              <div className="space-y-5 py-3">
                <div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center border border-[#668cf8]/25 bg-[#4778f5]/10 text-[10px] text-[#9db5ff]">n</span><div><div className="text-[10px] text-[#748198]">northstar <span className="px-1 text-[#455166]">·</span> 10:42</div><p className="mt-1.5 text-[13px] text-[#d6dce7]">Anyone got today's lecture notes? 📚</p></div></div>
                <div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center border border-white/10 bg-white/[.035] text-[10px] text-[#aab4c4]">o</span><div><div className="text-[10px] text-[#748198]">orbit <span className="px-1 text-[#455166]">·</span> 10:43</div><p className="mt-1.5 text-[13px] text-[#d6dce7]">I'll drop them here after class.</p></div></div>
                <div className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center border border-white/10 bg-white/[.035] text-[10px] text-[#aab4c4]">m</span><div><div className="text-[10px] text-[#748198]">moonlit <span className="px-1 text-[#455166]">·</span> 10:44</div><p className="mt-1.5 text-[13px] text-[#d6dce7]">You're a legend. 🖤</p></div></div>
              </div>
              <div className="flex items-center gap-3 border border-white/[.08] bg-white/[.025] px-4 py-3"><Radio size={14} className="text-[#83a2ff]"/><span className="text-[10px] text-[#8995a8]">Sample conversation · not live messages</span></div>
            </div>
            <div className="flex justify-between border-t border-white/[.08] px-5 py-3 vinta-mono text-[8px] tracking-wide text-[#667187]"><span>SECURITY FEATURES IN DEVELOPMENT</span><span>0.2.0</span></div>
          </div>
        </div>
      </section>

      <section id="about" className="border-y border-white/[.08] bg-white/[.018]">
        <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:px-12">
          <div><div className="vinta-mono text-[9px] uppercase tracking-[.2em] text-[#83a2ff]">/ A note on VINTA</div><h2 className="mt-5 max-w-sm text-[2.1rem] font-semibold leading-tight tracking-[-.045em]">Built for the conversations between classes.</h2></div>
          <div className="max-w-2xl space-y-5 text-[13px] leading-7 text-[#9da8b8]"><p>VINTA is a private campus group where people use a handle instead of putting their phone number on display.</p><p>Membership is controlled by invitations. Privacy and safety are being built into the product itself; encryption and account recovery are still under development and are not being advertised as finished.</p><div className="flex flex-wrap gap-2 pt-2 text-[9px] uppercase tracking-[.12em] text-[#9aa8c2]"><span className="border border-white/[.12] px-3 py-2">Pseudonymous profiles</span><span className="border border-white/[.12] px-3 py-2">Invite controlled</span><span className="border border-white/[.12] px-3 py-2">Privacy in progress</span></div></div>
        </div>
      </section>

      <section id="access" className="mx-auto max-w-[1360px] px-5 py-24 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[620px] border border-[#52627d]/35 bg-[#0d131e]">
          <div className="flex items-center justify-between border-b border-white/[.08] px-5 py-4 vinta-mono text-[9px] uppercase tracking-[.18em] text-[#8490a4]"><span className="flex items-center gap-2"><LockKeyhole size={13}/> Invitation access</span><span>ENTRY / 01</span></div>
          <div className="p-6 sm:p-10">
            <div className="vinta-mono text-[9px] uppercase tracking-[.2em] text-[#83a2ff]">For invited members</div>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.035em]">Have an invitation?</h2>
            <p className="mt-3 text-[13px] leading-7 text-[#97a2b4]">Use the code provided by a group administrator. Invitation validation will be enabled when the account system is ready.</p>
            <form onSubmit={submitInvite} className="mt-8 space-y-3">
              <label htmlFor="invite" className="vinta-mono text-[9px] uppercase tracking-[.16em] text-[#8793a8]">Invitation code</label>
              <input id="invite" value={invite} onChange={(event) => setInvite(event.target.value)} placeholder="Paste your invitation code" autoComplete="off" className="w-full border border-white/[.14] bg-[#080d15] px-4 py-4 text-[13px] tracking-[.08em] text-white outline-none placeholder:text-[#586477] focus:border-[#7196ff]/70"/>
              <button className="flex w-full items-center justify-between bg-[#4778f5] px-5 py-4 text-[11px] font-semibold text-white transition hover:bg-[#5d89ff]" type="submit"><span>Continue</span><ArrowUpRight size={15}/></button>
            </form>
            {notice && <p role="status" className="mt-4 border border-[#7196ff]/20 bg-[#4778f5]/[.07] p-3 vinta-mono text-[9px] leading-5 text-[#b2c5ff]">{notice}</p>}
            <p className="mt-5 vinta-mono text-[8px] leading-5 text-[#68758a]">PREVIEW ONLY — THIS FORM DOES NOT VALIDATE OR STORE INVITATION CODES.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[.08] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-4 text-[9px] tracking-wide text-[#738096] sm:flex-row"><span className="font-semibold tracking-[.24em] text-[#cbd3e1]">VINTA.</span><span>Private campus network · Prototype 0.2.0</span><a href="https://github.com/masterboy141/VINTA" target="_blank" rel="noreferrer" className="hover:text-white">Source repository ↗</a></div>
      </footer>
    </main>
  );
}
