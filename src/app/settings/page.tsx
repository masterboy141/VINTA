import Link from "next/link";
import { ArrowLeft, Bell, Fingerprint, LockKeyhole, Shield, UserRound } from "lucide-react";

const items = [
  { icon: UserRound, title: "Username", detail: "Your public pseudonymous identity", status: "Not configured" },
  { icon: LockKeyhole, title: "Account recovery", detail: "Recovery options will be managed on your device", status: "Not available" },
  { icon: Shield, title: "Encryption", detail: "Device keys and group encryption protocol", status: "Not implemented" },
  { icon: Bell, title: "Notifications", detail: "Choose how VINTA notifies you", status: "Not configured" },
];

export default function SettingsPage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-12">
      <Link href="/" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-white"><ArrowLeft size={14}/> Back to VINTA</Link>
      <div className="mt-10 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-300/10 text-violet-200"><Fingerprint size={22}/></div><div><h1 className="text-3xl font-semibold">Settings</h1><p className="mt-1 text-sm text-slate-500">Your account and privacy controls</p></div></div>
      <div className="mt-9 space-y-3">{items.map(({icon: Icon,title,detail,status}) => <section key={title} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101421]/80 p-5"><div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/[.04] text-slate-300"><Icon size={18}/></div><div className="min-w-0 flex-1"><h2 className="text-sm font-medium">{title}</h2><p className="mt-1 text-xs text-slate-500">{detail}</p></div><span className="text-right text-[10px] text-amber-200/70">{status}</span></section>)}</div>
      <p className="mt-6 rounded-2xl border border-amber-300/10 bg-amber-300/[.04] p-4 text-xs leading-6 text-amber-100/70">This is a design preview. Settings are not saved and no account or encryption keys exist yet.</p>
    </main>
  );
}
