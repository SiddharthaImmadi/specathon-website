import { supabase } from "./supabase";
import type { Status } from "../utils/constants";

export type TeamRow = {
  id: string;
  reg_code: string | null;
  created_at: string;
  team_name: string;
  team_size: number;
  domain: string;
  college: string;
  is_internal: boolean;
  leader_name: string;
  phone: string;
  email: string | null;
  leader_year: string | null;
  leader_roll: string | null;
  leader_department: string | null;
  college_state: string | null;
  college_city: string | null;
  project_title: string | null;
  abstract_url: string | null;
  payment_ack: boolean;
  status: Status;
  notes: string | null;
  github: string | null;
  linkedin: string | null;
};

export type MemberRow = {
  id: string;
  team_id: string;
  name: string;
  phone: string | null;
  year: string | null;
  roll_number: string | null;
  department: string | null;
  email: string | null;
  role: string | null;
  created_at: string;
};

export type FullTeam = TeamRow & { members: MemberRow[] };

function client() {
  if (!supabase) throw new Error("Supabase not configured");
  return supabase;
}

export async function listTeams(): Promise<TeamRow[]> {
  const { data, error } = await client()
    .from("teams")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as TeamRow[];
}

export async function listMembersFor(teamIds: string[]): Promise<MemberRow[]> {
  if (teamIds.length === 0) return [];
  const { data, error } = await client()
    .from("team_members")
    .select("*")
    .in("team_id", teamIds)
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as MemberRow[];
}

export async function getFullTeam(id: string): Promise<FullTeam> {
  const [{ data: team, error: te }, { data: members, error: me }] = await Promise.all([
    client().from("teams").select("*").eq("id", id).single(),
    client().from("team_members").select("*").eq("team_id", id).order("created_at"),
  ]);
  if (te) throw te;
  if (me) throw me;
  return { ...(team as TeamRow), members: (members ?? []) as MemberRow[] };
}

export async function updateTeamStatus(id: string, status: Status, actor: string | null) {
  const { error } = await client().from("teams").update({ status }).eq("id", id);
  if (error) throw error;
  await logAudit(actor, "status_update", "team", id, { status });
}

export async function updateTeamNotes(id: string, notes: string, actor: string | null) {
  const { error } = await client().from("teams").update({ notes }).eq("id", id);
  if (error) throw error;
  await logAudit(actor, "notes_update", "team", id, {});
}

export async function deleteTeams(ids: string[], actor: string | null) {
  if (ids.length === 0) return;
  const { error } = await client().from("teams").delete().in("id", ids);
  if (error) throw error;
  for (const id of ids) await logAudit(actor, "delete", "team", id, {});
}

export async function logAudit(
  actor: string | null,
  action: string,
  target_type: string,
  target_id: string,
  meta: Record<string, unknown>
) {
  try {
    await client()
      .from("audit_log")
      .insert({ actor, action, target_type, target_id, meta });
  } catch {
    // Non-fatal if audit fails — never block admin actions.
  }
}

/** Returns a short-lived signed URL for a stored abstract, or null. */
export async function getAbstractSignedUrl(path: string, ttlSeconds = 300): Promise<string | null> {
  const { data, error } = await client().storage.from("abstracts").createSignedUrl(path, ttlSeconds);
  if (error) return null;
  return data?.signedUrl ?? null;
}

export async function listAudit(limit = 50) {
  const { data, error } = await client()
    .from("audit_log")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}
