"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft, AtSign, Bell, Check, ChevronDown, CircleHelp, FileText,
  Image as ImageIcon, LockKeyhole, Menu, MoreHorizontal, Paperclip,
  Plus, Search, Send, Settings2, Shield, Smile, Users, Video, X
} from "lucide-react";

type Message = {
  id: number;
  author: string;
  initials: string;
  time: string;
  text: string;
  mine?: boolean;
  tone: string;
};

const starterMessages: Message[] = [
  { id: 1, author: "northstar", initials: "N", time: "10:42", text: "Anyone got the notes from today's lecture? 📚", tone: "cyan" },
  { id: 2, author: "orbit", initials: "O", time: "10:43", text: "I have them. I'll share them after class!", tone: "violet" },
  { id: 3, author: "moonlit", initials: "M", time: "10:44", text: "That would be amazing, thank you 🙌", tone: "rose" },
  { id: 4, author: "pixelwave", initials: "P", time: "10:46", text: "Also, are we meeting in the library for the project?", tone: "amber" },
];

const people = [
  ["N", "northstar", "cyan"], ["O", "orbit", "violet"], ["M", "moonlit", "rose"],
  ["P", "pixelwave", "amber"], ["S", "softstatic", "blue"],
] as const;

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-300/15 text-cyan-100",
  violet: "bg-violet-300/15 text-violet-100",
  rose: "bg-rose-300/15 text-rose-100",
  amber: "bg-amber-300/15 text-amber-100",
  blue: "bg-blue-300/15 text-blue-100",
};

export default function ChatPage() {
  const [messages, setMessages] = useState(starterMessages);
  const [draft, setDraft] = useState("");
  const [mobileMembers, setMobileMembers] = useState(false);
  const [showEmoji, setShowEmoji] = useState(false);
  const [notice, setNotice] = useState("Preview mode · messages stay in this browser tab only");
  const count = useMemo(() => messages.length, [messages.length]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((current) => [...current, {
      id: Date.now(), author: "you", initials: "Y", time, text: value, mine: true, tone: "violet",
    }]);
    setDraft("");
    setNotice("Demo message added locally · backend not connected");
  }

  function addEmoji(emoji: string) {
    setDraft((value) => value + emoji);
    setShowEmoji(false);
  }

  return (
    <main className="min-h-screen p-3 sm:p-5 lg:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1500px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0c101b]/95 shadow-2xl shadow-black/40">
        <aside className="hidden w-[250px] shrink-0 flex-col border-r border-white/[.07] bg-[#0a0e18] p-5 md:flex">
          <a href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-violet-300/10 text-violet-200"><AtSign size={20}/></span>
            <span className="text-lg font-semibold tracking-[.18em]">VINTA</span>
          </a>
          <div className="mt-10 flex items-center justify-between text-xs font-semibold uppercase tracking-[.16em] text-slate-500">
            Your spaces <button aria-label="Add space" className="rounded-lg p-1.5 hover:bg-white/5"><Plus size={15}/></button>
          </div>
          <button className="mt-4 flex items-center gap-3 rounded-2xl border border-violet-300/15 bg-violet-300/[.08] p-3 text-left">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-300/30 to-cyan-300/20 text-violet-100"><Users size={18}/></span>
            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">Campus room</span><span className="mt-1 block text-xs text-slate-500">General chat</span></span>
            <span className="h-2 w-2 rounded-full bg-emerald-300"/>
          </button>
          <div className="mt-auto space-y-2">
            <div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300"><Shield size={14} className="text-cyan-200"/> Privacy preview</div>
              <p className="mt-2 text-[11px] leading-5 text-slate-500">This interface is not connected to encrypted messaging yet.</p>
            </div>
            <a href="/settings" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-white/[.04] hover:text-white"><Settings2 size={17}/> Settings</a>
            <a href="/" className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-400 hover:bg-white/[.04] hover:text-white"><ArrowLeft size={17}/> Back to home</a>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[.07] px-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              <a href="/" className="rounded-xl p-2 text-slate-400 hover:bg-white/5 md:hidden" aria-label="Back home"><ArrowLeft size={18}/></a>
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-300/25 to-cyan-300/15 text-violet-100"><Users size={18}/></div>
              <div className="min-w-0"><div className="flex items-center gap-2"><h1 className="truncate text-sm font-semibold sm:text-base">Campus room</h1><ChevronDown size={14} className="text-slate-500"/></div><p className="mt-1 text-[11px] text-slate-500">General · {people.length + 1} members (sample)</p></div>
            </div>
            <div className="flex items-center gap-1 sm:gap-2">
              <button className="hidden rounded-xl p-2.5 text-slate-400 hover:bg-white/5 sm:block" aria-label="Search"><Search size={18}/></button>
              <button className="rounded-xl p-2.5 text-slate-400 hover:bg-white/5" aria-label="Notifications"><Bell size={18}/></button>
              <button onClick={() => setMobileMembers(!mobileMembers)} className="rounded-xl p-2.5 text-slate-400 hover:bg-white/5" aria-label="Toggle members"><Users size={18}/></button>
              <button className="rounded-xl p-2.5 text-slate-400 hover:bg-white/5" aria-label="More options"><MoreHorizontal size={19}/></button>
            </div>
          </header>

          <div className="flex items-center gap-2 border-b border-amber-300/10 bg-amber-300/[.045] px-4 py-2.5 text-[11px] leading-5 text-amber-100/80 sm:px-6">
            <LockKeyhole size={14} className="shrink-0 text-amber-200"/>
            <span><strong className="font-semibold">Preview only.</strong> These are sample messages; nothing is sent to a server or encrypted yet.</span>
          </div>

          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex-1 space-y-6 overflow-y-auto px-4 py-7 sm:px-7">
                <div className="mx-auto max-w-md text-center"><div className="inline-flex items-center gap-2 rounded-full border border-white/[.07] bg-white/[.025] px-3 py-1.5 text-[10px] text-slate-500"><LockKeyhole size={11}/> TODAY · SAMPLE CONVERSATION</div><p className="mt-3 text-xs leading-5 text-slate-600">A place for classmates to share ideas, ask questions and help each other out.</p></div>
                {messages.map((message) => (
                  <div key={message.id} className={`flex gap-3 ${message.mine ? "justify-end" : "justify-start"}`}>
                    {!message.mine && <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-medium ${colorMap[message.tone]}`}>{message.initials}</div>}
                    <div className={`max-w-[84%] sm:max-w-[70%] ${message.mine ? "items-end" : "items-start"} flex flex-col`}>
                      <div className={`mb-2 flex items-center gap-2 text-[11px] text-slate-500 ${message.mine ? "justify-end" : ""}`}><span className="font-medium text-slate-300">{message.author}</span><span>{message.time}</span></div>
                      <div className={`rounded-2xl px-4 py-3 text-sm leading-6 ${message.mine ? "rounded-tr-sm border border-violet-300/15 bg-violet-300/10 text-violet-50" : "rounded-tl-sm border border-white/[.07] bg-white/[.045] text-slate-200"}`}>{message.text}</div>
                      {message.mine && <span className="mt-1.5 text-[10px] text-slate-600">Local preview <Check size={11} className="ml-1 inline"/></span>}
                    </div>
                    {message.mine && <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-violet-300/15 text-xs text-violet-100">Y</div>}
                  </div>
                ))}
                <div className="py-2 text-center text-[10px] text-slate-600">{count} sample/local messages in this preview</div>
              </div>

              <div className="border-t border-white/[.07] p-4 sm:p-6">
                <div className="relative">
                  {showEmoji && <div className="absolute bottom-16 left-0 z-10 flex gap-2 rounded-2xl border border-white/10 bg-[#171d2c] p-3 shadow-xl">{["😀","😂","❤️","👍","🙌","🔥","📚","✨","🥲","🎉"].map((emoji) => <button key={emoji} onClick={() => addEmoji(emoji)} className="rounded-lg p-1 text-xl hover:bg-white/10">{emoji}</button>)}</div>}
                  <form onSubmit={sendMessage} className="flex items-end gap-2 rounded-2xl border border-white/10 bg-white/[.035] p-2 focus-within:border-violet-300/30">
                    <button type="button" onClick={() => setShowEmoji(!showEmoji)} className="rounded-xl p-2.5 text-slate-500 hover:bg-white/5 hover:text-violet-200" aria-label="Emoji picker"><Smile size={19}/></button>
                    <label className="sr-only" htmlFor="message">Write a message</label>
                    <input id="message" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Write something to the group..." className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-white outline-none placeholder:text-slate-600" />
                    <button type="button" className="hidden rounded-xl p-2.5 text-slate-500 hover:bg-white/5 sm:block" aria-label="Attach file (not connected)"><Paperclip size={18}/></button>
                    <button type="submit" disabled={!draft.trim()} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-300 text-slate-950 transition hover:bg-violet-200 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Add local preview message"><Send size={17}/></button>
                  </form>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-600"><span>{notice}</span><span>Enter to add · Shift + Enter for new line</span></div>
                </div>
              </div>
            </div>

            <aside className={`${mobileMembers ? "flex" : "hidden"} absolute inset-x-5 bottom-5 top-28 z-20 flex-col rounded-2xl border border-white/10 bg-[#101624] p-5 shadow-2xl md:static md:z-auto md:flex md:w-[245px] md:shrink-0 md:rounded-none md:border-0 md:border-l md:border-white/[.07] md:bg-transparent md:shadow-none`}>
              <div className="flex items-center justify-between"><h2 className="text-xs font-semibold uppercase tracking-[.15em] text-slate-400">Members <span className="ml-1 text-slate-600">({people.length + 1})</span></h2><button onClick={() => setMobileMembers(false)} className="rounded-lg p-1 text-slate-500 hover:bg-white/5 md:hidden" aria-label="Close members"><X size={17}/></button></div>
              <div className="mt-5 flex items-center gap-3"><div className="h-2 w-2 rounded-full bg-emerald-300"/><span className="text-xs text-slate-500">Online in preview</span></div>
              <div className="mt-4 space-y-4">{people.map(([initial, name, tone]) => <div key={name} className="flex items-center gap-3"><div className={`grid h-9 w-9 place-items-center rounded-full text-xs ${colorMap[tone]}`}>{initial}</div><div className="min-w-0"><div className="truncate text-xs font-medium text-slate-300">{name}</div><div className="mt-1 text-[10px] text-slate-600">Sample member</div></div></div>)}<div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-full bg-violet-300/15 text-xs text-violet-100">Y</div><div><div className="text-xs font-medium text-slate-300">you</div><div className="mt-1 text-[10px] text-slate-600">This device</div></div></div></div>
              <div className="mt-auto rounded-2xl border border-white/[.07] bg-white/[.025] p-3"><div className="flex items-center gap-2 text-xs text-slate-300"><CircleHelp size={14}/> Still in development</div><p className="mt-2 text-[11px] leading-5 text-slate-500">Member controls, invites, blocking and reporting will be connected in later phases.</p></div>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}
