import Link from "next/link";
import { ArrowLeft, Fingerprint, LockKeyhole } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-[#101421]/90 p-8 shadow-2xl shadow-black/30">
        <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-white"><ArrowLeft size={14}/> Back to VINTA</Link>
        <div className="mt-9 grid h-12 w-12 place-items-center rounded-2xl bg-violet-300/10 text-violet-200"><Fingerprint size={23}/></div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Welcome back.</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">Sign in with your VINTA username. No phone number needed.</p>
        <div className="mt-8 space-y-4">
          <label className="block text-xs text-slate-400">Username<input disabled placeholder="your_username" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300 outline-none placeholder:text-slate-600"/></label>
          <label className="block text-xs text-slate-400">Password<input disabled type="password" placeholder="Your password" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300 outline-none placeholder:text-slate-600"/></label>
          <button disabled className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-300 py-3 text-sm font-semibold text-slate-950 opacity-50"><LockKeyhole size={16}/> Authentication not connected</button>
        </div>
        <p className="mt-6 rounded-xl border border-amber-300/10 bg-amber-300/[.04] p-3 text-xs leading-5 text-amber-100/70">Preview screen only. No credentials are collected or transmitted. Account creation and secure recovery will be implemented with the backend.</p>
        <p className="mt-6 text-center text-xs text-slate-500">New to VINTA? <Link href="/register" className="text-violet-200 hover:text-white">Create an account</Link></p>
      </section>
    </main>
  );
}
