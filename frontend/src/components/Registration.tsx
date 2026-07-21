import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2, Loader2, AlertTriangle, User, Users, FileText, Copy, Check, Upload, X, Download, Info,
} from "lucide-react";
import Reveal from "./Reveal";
import { ASSETS, READY } from "@/utils/assets";
import {
  COLLEGE_OPTIONS,
  DEPARTMENT_OPTIONS,
  DOMAIN_OPTIONS,
  TEAM_SIZE_OPTIONS,
  YEAR_OPTIONS,
} from "@/utils/constants";
import {
  isSupabaseReady,
  MemberInput,
  registerTeam,
  RegistrationResult,
  uploadAbstract,
  validateAbstract,
} from "@/services/supabase";

type Status =
  | { kind: "idle" }
  | { kind: "uploading" }
  | { kind: "submitting" }
  | { kind: "ok"; result: RegistrationResult }
  | { kind: "err"; msg: string };

const inputCls = "field";
const labelCls = "block eyebrow mb-2";

const emptyMember = (): MemberInput => ({
  name: "",
  phone: "",
  email: "",
  year: "",
  roll_number: "",
  department: "",
});

export default function Registration() {
  // Team-level
  const [teamName, setTeamName] = useState("");
  const [teamSize, setTeamSize] = useState<number>(3);
  const [domain, setDomain] = useState<string>(DOMAIN_OPTIONS[0]);
  const [collegeChoice, setCollegeChoice] = useState<string>(COLLEGE_OPTIONS[0]);
  const [collegeName, setCollegeName] = useState("");
  const [collegeCity, setCollegeCity] = useState("");
  const [collegeState, setCollegeState] = useState("");

  // Leader
  const [leaderName, setLeaderName] = useState("");
  const [leaderEmail, setLeaderEmail] = useState("");
  const [leaderPhone, setLeaderPhone] = useState("");
  const [leaderYear, setLeaderYear] = useState<string>(YEAR_OPTIONS[0]);
  const [leaderRoll, setLeaderRoll] = useState("");
  const [leaderDept, setLeaderDept] = useState<string>(DEPARTMENT_OPTIONS[0]);

  // Project
  const [projectTitle, setProjectTitle] = useState("");
  const [abstractFile, setAbstractFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Consent
  const [paymentAck, setPaymentAck] = useState(false);
  const [abstractAck, setAbstractAck] = useState(false);

  // Members
  const [members, setMembers] = useState<MemberInput[]>([emptyMember(), emptyMember()]);

  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const isInternal = collegeChoice === COLLEGE_OPTIONS[0];

  const requiredMembers = teamSize - 1;
  const visibleMembers = useMemo(() => {
    const arr = [...members];
    while (arr.length < requiredMembers) arr.push(emptyMember());
    return arr.slice(0, requiredMembers);
  }, [members, requiredMembers]);

  const updateMember = (i: number, patch: Partial<MemberInput>) => {
    setMembers((prev) => {
      const next = [...prev];
      while (next.length <= i) next.push(emptyMember());
      next[i] = { ...next[i], ...patch };
      return next;
    });
  };

  const onFilePick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (!f) {
      setAbstractFile(null);
      return;
    }
    const err = validateAbstract(f);
    if (err) {
      setStatus({ kind: "err", msg: err });
      setAbstractFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    setStatus({ kind: "idle" });
    setAbstractFile(f);
  };

  const clearFile = () => {
    setAbstractFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const fileErr = validateAbstract(abstractFile);
    if (fileErr) {
      setStatus({ kind: "err", msg: fileErr });
      return;
    }
    if (!abstractAck) {
      setStatus({ kind: "err", msg: "Please confirm you used the provided PPT template for your abstract submission, If not please do submit in the given template itself or else we will not evaluate your abstract strictly." });
      return;
    }
    try {
      setStatus({ kind: "uploading" });
      const abstract_url = await uploadAbstract(abstractFile!);

      setStatus({ kind: "submitting" });
      const result = await registerTeam({
        team_name: teamName,
        team_size: teamSize,
        domain,
        college: isInternal ? COLLEGE_OPTIONS[0] : collegeName,
        is_internal: isInternal,
        leader_name: leaderName,
        email: leaderEmail,
        phone: leaderPhone,
        leader_year: isInternal ? leaderYear : undefined,
        leader_roll: isInternal ? leaderRoll : undefined,
        leader_department: isInternal ? leaderDept : undefined,
        college_state: !isInternal ? collegeState : undefined,
        college_city: !isInternal ? collegeCity : undefined,
        project_title: projectTitle,
        abstract_url,
        payment_ack: paymentAck,
        members: visibleMembers,
      });

      setStatus({ kind: "ok", result });
    } catch (err) {
      setStatus({ kind: "err", msg: err instanceof Error ? err.message : "Unknown error." });
    }
  };

  const copyRegId = async () => {
    if (status.kind !== "ok") return;
    try {
      await navigator.clipboard.writeText(status.result.reg_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available (older browsers). Fallback: select the input.
    }
  };

  const busy = status.kind === "uploading" || status.kind === "submitting";
  const canSubmit = paymentAck && abstractAck;
  const submitLabel =
    status.kind === "uploading" ? "Uploading abstract" :
    status.kind === "submitting" ? "Submitting" :
    "Lock it in";

  return (
    <section id="register" className="relative py-32 md:py-40">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        {/* Glassmorphism announcement banner */}
        <Reveal>
          <div className="rounded-2xl glass border-lumen/20 p-5 md:p-6 mb-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <div className="flex items-start gap-3 flex-1">
              <span className="h-9 w-9 shrink-0 rounded-lg bg-lumen/10 border border-lumen/30 flex items-center justify-center text-lumen">
                <Info size={16} />
              </span>
              <p className="text-sm md:text-[15px] text-fg/85 leading-relaxed">
                Abstract submission in the <span className="text-lumen font-medium">provided PPT template</span> must be strictly followed.
              </p>
            </div>
            <a
              href={READY.ppt ? ASSETS.pptTemplate : undefined}
              download={READY.ppt || undefined}
              target={READY.ppt ? "_blank" : undefined}
              rel="noopener noreferrer"
              data-cursor
              aria-disabled={!READY.ppt}
              className={`btn-gradient shrink-0 self-start md:self-auto ${READY.ppt ? "" : "opacity-70 cursor-not-allowed"}`}
            >
              <Download size={15} className="text-lumen" />
              {READY.ppt ? "Download PPT Template" : "PPT Template · Soon"}
            </a>
          </div>
        </Reveal>

        <div className="text-center mb-12">
          <Reveal>
            <div className="eyebrow inline-flex items-center gap-3">
              <span className="h-px w-8 bg-white/25" />
              Registration
              <span className="h-px w-8 bg-white/25" />
            </div>
            <h2 className="mt-6 font-display text-3xl md:text-5xl leading-[1.05] tracking-tightest">
              Register your Team for <span className="font-serif italic text-lumen">SPECATHON 2026</span>
            </h2>
            <p className="mt-6 text-muted max-w-xl mx-auto text-sm">
              Teams of 2–4. One entry per team lead email. We'll confirm by email within 24 hours.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative rounded-3xl glass p-6 md:p-10">
            <AnimatePresence mode="wait">
              {status.kind === "ok" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-16 md:py-20 text-center max-w-xl mx-auto"
                >
                  <CheckCircle2 size={44} className="mx-auto text-lumen" />
                  <h3 className="mt-6 font-display text-3xl md:text-4xl tracking-tightest">
                    You're in.
                  </h3>
                  <p className="mt-3 text-muted text-sm">
                    Team <span className="text-fg">{teamName}</span> registered. Keep your Registration ID somewhere safe — you'll need it for shortlisting and payment.
                  </p>

                  <div className="mt-8">
                    <div className="eyebrow mb-3">Your Registration ID</div>
                    <div className="inline-flex items-stretch rounded-xl border border-plasma/40 bg-plasma/[0.06] overflow-hidden">
                      <div className="px-5 py-4 font-mono text-xl md:text-2xl tracking-[0.16em] text-fg select-all">
                        {status.result.reg_code}
                      </div>
                      <button
                        type="button"
                        onClick={copyRegId}
                        aria-label="Copy Registration ID"
                        className="px-4 border-l border-plasma/30 hover:bg-plasma/[0.14] transition-colors flex items-center gap-2 text-sm text-fg/90"
                      >
                        {copied ? <Check size={15} className="text-lumen" /> : <Copy size={15} />}
                        <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
                      </button>
                    </div>
                    <AnimatePresence>
                      {copied && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="mt-3 text-xs text-lumen font-mono uppercase tracking-[0.24em]"
                        >
                          Copied to clipboard
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-10 text-xs text-muted">
                    A confirmation has been queued to <span className="text-fg">{leaderEmail}</span>.
                    Payment (₹350 / head) is only due <span className="text-fg">after your abstract is shortlisted</span>.
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-10"
                >
                  {!isSupabaseReady() && (
                    <div className="flex items-start gap-3 rounded-lg border border-gold/30 bg-gold/[0.06] p-4 text-sm text-gold/90">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                      <div>Supabase isn't configured. Add env vars and restart the dev server.</div>
                    </div>
                  )}

                  {/* Team */}
                  <fieldset className="space-y-6">
                    <legend className="eyebrow mb-4 flex items-center gap-2">
                      <Users size={12} /> Team details
                    </legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <Field label="Team name" required>
                        <input required className={inputCls} value={teamName} onChange={(e) => setTeamName(e.target.value)} placeholder="e.g. Segfault Society" />
                      </Field>
                      <Field label="Team size" required>
                        <select required className={inputCls} value={teamSize} onChange={(e) => setTeamSize(Number(e.target.value))}>
                          {TEAM_SIZE_OPTIONS.map((n) => (
                            <option key={n} value={n} className="bg-ink">{n} members</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="Domain" required>
                        <select required className={inputCls} value={domain} onChange={(e) => setDomain(e.target.value)}>
                          {DOMAIN_OPTIONS.map((d) => (
                            <option key={d} value={d} className="bg-ink">{d}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="College" required>
                        <select required className={inputCls} value={collegeChoice} onChange={(e) => setCollegeChoice(e.target.value)}>
                          {COLLEGE_OPTIONS.map((c) => (
                            <option key={c} value={c} className="bg-ink">{c}</option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    <AnimatePresence initial={false} mode="wait">
                      {!isInternal && (
                        <motion.div
                          key="external"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
                            <Field label="College name" required>
                              <input required className={inputCls} value={collegeName} onChange={(e) => setCollegeName(e.target.value)} placeholder="e.g. IIT Delhi" />
                            </Field>
                            <Field label="College city" required>
                              <input required className={inputCls} value={collegeCity} onChange={(e) => setCollegeCity(e.target.value)} placeholder="e.g. New Delhi" />
                            </Field>
                            <Field label="College state" required>
                              <input required className={inputCls} value={collegeState} onChange={(e) => setCollegeState(e.target.value)} placeholder="e.g. Delhi" />
                            </Field>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </fieldset>

                  {/* Project */}
                  <fieldset className="space-y-6">
                    <legend className="eyebrow mb-4 flex items-center gap-2">
                      <FileText size={12} /> Project
                    </legend>
                    <div className="grid grid-cols-1 gap-5">
                      <Field label="Project title" required>
                        <input required className={inputCls} value={projectTitle} onChange={(e) => setProjectTitle(e.target.value)} placeholder="e.g. Real-time flood risk from satellite imagery" />
                      </Field>
                      <div>
                        <span className={labelCls}>
                          Abstract <span className="text-plasma">*</span>
                          <span className="ml-2 font-mono text-[10px] text-muted normal-case tracking-normal">
                            PPTX only · max 10 MB
                          </span>
                        </span>
                        <FileDrop file={abstractFile} onPick={() => fileInputRef.current?.click()} onClear={clearFile} />
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation"
                          onChange={onFilePick}
                          className="sr-only"
                        />
                        <p className="mt-2 text-xs text-muted">
                          Note: Ensure your submitting in the same template provided in the website.
                        </p>
                      </div>
                    </div>
                  </fieldset>

                  {/* Leader */}
                  <fieldset className="space-y-6">
                    <legend className="eyebrow mb-4 flex items-center gap-2">
                      <User size={12} /> Team leader
                    </legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <Field label="Name" required>
                        <input required className={inputCls} value={leaderName} onChange={(e) => setLeaderName(e.target.value)} placeholder="Full name" />
                      </Field>
                      <Field label="Email" required>
                        <input required type="email" autoComplete="email" className={inputCls} value={leaderEmail} onChange={(e) => setLeaderEmail(e.target.value)} placeholder="you@example.com" />
                      </Field>
                      <Field label="Phone number" required>
                        <input required type="tel" className={inputCls} value={leaderPhone} onChange={(e) => setLeaderPhone(e.target.value)} placeholder="10-digit number" />
                      </Field>
                      {isInternal && (
                        <Field label="Year" required>
                          <select required className={inputCls} value={leaderYear} onChange={(e) => setLeaderYear(e.target.value)}>
                            {YEAR_OPTIONS.map((y) => <option key={y} value={y} className="bg-ink">{y}</option>)}
                          </select>
                        </Field>
                      )}
                      <AnimatePresence initial={false}>
                        {isInternal && (
                          <motion.div
                            key="leader-academic"
                            className="contents"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <Field label="Roll number" required>
                              <input required className={inputCls} value={leaderRoll} onChange={(e) => setLeaderRoll(e.target.value.toUpperCase())} placeholder="e.g. 21A81A0500" />
                            </Field>
                            <Field label="Department" required full>
                              <select required className={inputCls} value={leaderDept} onChange={(e) => setLeaderDept(e.target.value)}>
                                {DEPARTMENT_OPTIONS.map((d) => <option key={d} value={d} className="bg-ink">{d}</option>)}
                              </select>
                            </Field>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </fieldset>

                  {/* Members */}
                  <fieldset className="space-y-6">
                    <legend className="eyebrow mb-4 flex items-center gap-2">
                      <Users size={12} /> Team members ({requiredMembers})
                    </legend>
                    <div className="space-y-6">
                      <AnimatePresence initial={false}>
                        {visibleMembers.map((m, i) => (
                          <motion.div
                            key={i}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.3 }}
                            className="rounded-xl border border-white/[0.06] bg-white/[0.015] p-5"
                          >
                            <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted mb-4">
                              Member {i + 2}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                              <Field label="Name" required>
                                <input required className={inputCls} value={m.name} onChange={(e) => updateMember(i, { name: e.target.value })} placeholder="Full name" />
                              </Field>
                              <Field label="Phone number" required>
                                <input required type="tel" className={inputCls} value={m.phone ?? ""} onChange={(e) => updateMember(i, { phone: e.target.value })} placeholder="10-digit number" />
                              </Field>
                              {i === 0 && (
                                <Field label="Email" required full>
                                  <input required type="email" className={inputCls} value={m.email ?? ""} onChange={(e) => updateMember(i, { email: e.target.value })} placeholder="member@example.com" />
                                </Field>
                              )}
                              {isInternal && (
                                <>
                                  <Field label="Year" required>
                                    <select required className={inputCls} value={m.year ?? ""} onChange={(e) => updateMember(i, { year: e.target.value })}>
                                      <option value="" className="bg-ink">Select year</option>
                                      {YEAR_OPTIONS.map((y) => <option key={y} value={y} className="bg-ink">{y}</option>)}
                                    </select>
                                  </Field>
                                  <Field label="Roll number" required>
                                    <input required className={inputCls} value={m.roll_number ?? ""} onChange={(e) => updateMember(i, { roll_number: e.target.value.toUpperCase() })} placeholder="e.g. 21A81A0500" />
                                  </Field>
                                  <Field label="Department" required full>
                                    <select required className={inputCls} value={m.department ?? ""} onChange={(e) => updateMember(i, { department: e.target.value })}>
                                      <option value="" className="bg-ink">Select department</option>
                                      {DEPARTMENT_OPTIONS.map((d) => <option key={d} value={d} className="bg-ink">{d}</option>)}
                                    </select>
                                  </Field>
                                </>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </fieldset>

                  {/* Payment acknowledgement */}
                  <label className="flex items-start gap-3 rounded-xl border border-gold/25 bg-gold/[0.04] p-4 cursor-pointer select-none hover:border-gold/40 transition-colors">
                    <input
                      type="checkbox"
                      required
                      checked={paymentAck}
                      onChange={(e) => setPaymentAck(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-gold shrink-0"
                    />
                    <span className="text-sm text-fg/90">
                      I acknowledge that <span className="text-gold font-medium">payment of ₹350 per head</span> must be completed <span className="underline decoration-gold/60 underline-offset-2">only after our abstract has been shortlisted / finalized</span>. No payment is due at registration.
                    </span>
                  </label>

                  {/* Abstract-template acknowledgement */}
                  <label className="flex items-start gap-3 rounded-xl border border-lumen/25 bg-lumen/[0.04] p-4 cursor-pointer select-none hover:border-lumen/40 transition-colors">
                    <input
                      type="checkbox"
                      required
                      checked={abstractAck}
                      onChange={(e) => setAbstractAck(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-lumen shrink-0"
                    />
                    <span className="text-sm text-fg/90">
                      I confirm that our abstract has been prepared and submitted using the <span className="text-lumen font-medium">provided SPECATHON PPT template</span>.
                    </span>
                  </label>

                  {status.kind === "err" && (
                    <div className="flex items-start gap-3 rounded-lg border border-ember/40 bg-ember/[0.08] p-4 text-sm text-ember">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                      <span>{status.msg}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
                    <p className="text-xs text-muted max-w-md">
                      By registering, the leader confirms all members consent to the code of conduct and the on-site schedule.
                    </p>
                    <button
                      type="submit"
                      disabled={busy || !canSubmit}
                      title={!canSubmit ? "Tick both acknowledgements above to continue" : undefined}
                      className={
                        canSubmit
                          ? "btn-primary disabled:opacity-70"
                          : "inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-panel/60 border border-line text-muted cursor-not-allowed shadow-none"
                      }
                    >
                      {busy ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          {submitLabel}
                        </>
                      ) : (
                        <>{submitLabel}</>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  required,
  full,
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  full?: boolean;
}) {
  return (
    <label className={full ? "md:col-span-2 block" : "block"}>
      <span className={labelCls}>
        {label} {required && <span className="text-plasma">*</span>}
      </span>
      {children}
    </label>
  );
}

function FileDrop({
  file,
  onPick,
  onClear,
}: {
  file: File | null;
  onPick: () => void;
  onClear: () => void;
}) {
  if (file) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-lumen/30 bg-lumen/[0.05] px-4 py-3 text-sm">
        <div className="flex items-center gap-3 min-w-0">
          <FileText size={16} className="text-lumen shrink-0" />
          <div className="min-w-0">
            <div className="truncate text-fg">{file.name}</div>
            <div className="text-[11px] text-muted font-mono">
              {(file.size / 1024).toFixed(0)} KB · {file.type.split("/").pop()?.toUpperCase()}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button type="button" onClick={onPick} className="text-xs text-fg/80 hover:text-lumen">
            Replace
          </button>
          <button
            type="button"
            onClick={onClear}
            aria-label="Remove file"
            className="h-7 w-7 rounded-md border border-white/[0.08] flex items-center justify-center hover:text-ember hover:border-ember/40"
          >
            <X size={12} />
          </button>
        </div>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onPick}
      className="w-full flex items-center gap-3 justify-center rounded-lg border border-dashed border-white/[0.12] bg-white/[0.015] hover:border-lumen/40 hover:bg-lumen/[0.04] px-4 py-5 text-sm text-muted transition-colors"
    >
      <Upload size={16} />
      <span>
        <span className="text-fg">Click to upload</span> your abstract
      </span>
    </button>
  );
}
