import { createClient, PostgrestError } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: true, autoRefreshToken: true, storageKey: "specathon-admin-auth" },
      })
    : null;

export const isSupabaseReady = () => Boolean(supabase);

/* ─── Types ─────────────────────────────────────────────────────── */

export type MemberInput = {
  name: string;
  phone?: string;
  year?: string;
  roll_number?: string;
  department?: string;
  email?: string;
};

export type TeamInput = {
  team_name: string;
  team_size: number;
  domain: string;
  college: string;
  is_internal: boolean;

  // Leader
  leader_name: string;
  phone: string;
  email: string;
  leader_year?: string;
  leader_roll?: string;
  leader_department?: string;

  // External college
  college_state?: string;
  college_city?: string;

  // Project
  project_title: string;
  abstract_url?: string;

  // Consent
  payment_ack: boolean;

  members: MemberInput[];
};

export type RegistrationResult = {
  id: string;
  reg_code: string;
};

/* ─── Errors ────────────────────────────────────────────────────── */

const isDev = import.meta.env.DEV;

function friendly(err: PostgrestError | Error): Error {
  if (isDev) console.error("[supabase]", err);
  if (!("code" in err) || !err.code) {
    return new Error(err.message || "Registration failed. Please try again.");
  }
  const code = err.code;
  const msg = err.message ?? "";
  if (code === "22023") return new Error(msg || "Some fields are invalid.");
  if (code === "23505") return new Error("This email has already been registered.");
  if (code === "42883")
    return new Error(
      "The registration function isn't installed yet. Apply the SQL migrations in supabase/migrations/."
    );
  if (code === "42501")
    return new Error("Registration permission denied. Re-run the RLS migrations.");
  return new Error(msg || `Registration failed (${code}).`);
}

/* ─── Client-side validation ────────────────────────────────────── */

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const digits = (s: string) => s.replace(/\D/g, "");

function validate(input: TeamInput): string | null {
  if (!input.team_name.trim()) return "Team name is required.";
  if (!input.leader_name.trim()) return "Team leader name is required.";
  if (!EMAIL_RE.test(input.email.trim())) return "Enter a valid team lead email.";
  if (digits(input.phone).length < 10) return "Enter a valid 10-digit leader phone.";
  if (!input.college.trim()) return "Select a college.";
  if (!input.domain.trim()) return "Select a domain.";
  if (!input.project_title.trim()) return "Enter a project title.";
  if (input.team_size < 2 || input.team_size > 4) return "Team size must be 2, 3, or 4.";
  if (!input.payment_ack) return "Please acknowledge the payment note before submitting.";

  if (input.is_internal) {
    if (!input.leader_year?.trim()) return "Select the leader's year.";
    if (!input.leader_roll?.trim() || !/^[A-Z0-9]{6,15}$/i.test(input.leader_roll.trim()))
      return "Roll number must be 6–15 alphanumeric characters.";
    if (!input.leader_department?.trim()) return "Select the leader's department.";
  } else {
    if (!input.college_state?.trim()) return "College state is required.";
    if (!input.college_city?.trim()) return "College city is required.";
  }

  const expected = input.team_size - 1;
  const filled = input.members.filter((m) => m.name.trim().length > 0);
  if (filled.length < expected) return `Add all ${expected} team members.`;

  for (const [i, m] of filled.entries()) {
    const label = `Member ${i + 2}`;
    if (!m.name.trim()) return `${label} name is required.`;
    if (!m.phone || digits(m.phone).length < 10) return `${label}: enter a valid phone number.`;
    if (i === 0 && (!m.email || !EMAIL_RE.test(m.email.trim())))
      return `${label}: a valid email is required.`;
    if (input.is_internal) {
      if (!m.year?.trim()) return `${label}: select year.`;
      if (!m.roll_number?.trim() || !/^[A-Z0-9]{6,15}$/i.test(m.roll_number.trim()))
        return `${label}: enter a valid roll number.`;
      if (!m.department?.trim()) return `${label}: select department.`;
    }
  }
  return null;
}

/* ─── Abstract upload (Supabase Storage) ────────────────────────── */

const ABSTRACT_BUCKET = "abstracts";
const ABSTRACT_MAX_BYTES = 10 * 1024 * 1024; // 10 MB
const PPTX_MIME = "application/vnd.openxmlformats-officedocument.presentationml.presentation";

export function validateAbstract(file: File | null): string | null {
  if (!file) return "Please upload your abstract (.pptx).";
  const mime = file.type || "";
  const name = (file.name || "").toLowerCase();
  const isPptx = mime === PPTX_MIME || name.endsWith(".pptx");
  if (!isPptx) return "Abstract must be a PowerPoint (.pptx) file.";
  if (file.size > ABSTRACT_MAX_BYTES) return "Abstract file must be under 10 MB.";
  return null;
}

/** Uploads to `submissions/{uuid}-{safeName}` and returns the storage path. */
export async function uploadAbstract(file: File): Promise<string> {
  if (!supabase) throw new Error("Supabase is not configured.");
  const problem = validateAbstract(file);
  if (problem) throw new Error(problem);

  const safeName = file.name.replace(/[^\w.\-]+/g, "_").slice(-80);
  const id =
    (globalThis.crypto?.randomUUID?.() as string | undefined) ??
    `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const path = `submissions/${id}-${safeName}`;

  const { error } = await supabase.storage
    .from(ABSTRACT_BUCKET)
    .upload(path, file, {
      contentType: PPTX_MIME,
      cacheControl: "3600",
      upsert: false,
    });
  if (error) {
    if (isDev) console.error("[supabase] abstract upload failed", error);
    throw new Error(`Abstract upload failed: ${error.message}`);
  }
  return path;
}

/* ─── Registration ──────────────────────────────────────────────── */

export async function registerTeam(input: TeamInput): Promise<RegistrationResult> {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file, then restart the dev server."
    );
  }

  const problem = validate(input);
  if (problem) throw new Error(problem);

  const team = {
    team_name: input.team_name.trim(),
    leader_name: input.leader_name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    college: input.college.trim(),
    team_size: input.team_size,
    domain: input.domain,
    is_internal: input.is_internal,
    leader_year: input.leader_year ?? "",
    leader_roll: input.leader_roll ?? "",
    leader_department: input.leader_department ?? "",
    college_state: input.college_state ?? "",
    college_city: input.college_city ?? "",
    project_title: input.project_title.trim(),
    abstract_url: input.abstract_url ?? "",
    payment_ack: input.payment_ack,
  };

  const members = input.members
    .filter((m) => m.name.trim().length > 0)
    .map((m) => ({
      name: m.name.trim(),
      phone: m.phone ?? "",
      year: m.year ?? "",
      roll_number: m.roll_number ?? "",
      department: m.department ?? "",
      email: m.email ?? "",
    }));

  const { data, error } = await supabase.rpc("register_team", { team, members });
  if (error) throw friendly(error);
  if (!data) throw new Error("No registration data returned — please retry.");

  // RPC now returns jsonb { id, reg_code }
  const row = data as RegistrationResult | string;
  if (typeof row === "string") return { id: row, reg_code: row };
  return row;
}
