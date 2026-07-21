import { useState } from "react";
import { Download, ChevronDown, FileSpreadsheet, FileText, FileType2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import type { FullTeam } from "@/services/admin";
import { listMembersFor } from "@/services/admin";
import { supabase } from "@/services/supabase";
import type { TeamRow } from "@/services/admin";
import {
  exportAllCsv, exportAllPdf, exportAllXlsx,
  exportOthersCsv, exportOthersPdf, exportOthersXlsx,
  exportStPetersCsv, exportStPetersPdf, exportStPetersXlsx,
} from "@/utils/exports";

type Scope = "spec" | "others" | "all";

async function fetchFull(rows: TeamRow[]): Promise<FullTeam[]> {
  const members = await listMembersFor(rows.map((r) => r.id));
  const byTeam = new Map<string, FullTeam["members"]>();
  for (const m of members) {
    const list = byTeam.get(m.team_id) ?? [];
    list.push(m);
    byTeam.set(m.team_id, list);
  }
  return rows.map((r) => ({ ...r, members: byTeam.get(r.id) ?? [] }));
}

export default function ExportBar({ rows }: { rows: TeamRow[] }) {
  const [open, setOpen] = useState<Scope | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async (scope: Scope, format: "xlsx" | "csv" | "pdf") => {
    if (!supabase) return;
    try {
      setBusy(true);
      const STPETERS = "St. Peter's Engineering College";
      const isSpec = (r: TeamRow) => r.is_internal || r.college === STPETERS;
      const scoped =
        scope === "spec"   ? rows.filter(isSpec) :
        scope === "others" ? rows.filter((r) => !isSpec(r)) :
                             rows;
      if (scoped.length === 0) {
        toast.info("Nothing to export in the current filter.");
        return;
      }
      const full = await fetchFull(scoped);
      if (scope === "spec") {
        if (format === "xlsx") exportStPetersXlsx(full);
        if (format === "csv")  exportStPetersCsv(full);
        if (format === "pdf")  exportStPetersPdf(full);
      } else if (scope === "others") {
        if (format === "xlsx") exportOthersXlsx(full);
        if (format === "csv")  exportOthersCsv(full);
        if (format === "pdf")  exportOthersPdf(full);
      } else {
        if (format === "xlsx") exportAllXlsx(full);
        if (format === "csv")  exportAllCsv(full);
        if (format === "pdf")  exportAllPdf(full);
      }
      toast.success(`Exported ${scoped.length} team${scoped.length === 1 ? "" : "s"} as ${format.toUpperCase()}.`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Export failed.");
    } finally {
      setBusy(false);
      setOpen(null);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <ExportButton
        label="St. Peter's"
        onOpen={() => setOpen(open === "spec" ? null : "spec")}
        open={open === "spec"}
        onRun={(f) => run("spec", f)}
        busy={busy}
      />
      <ExportButton
        label="Other Colleges"
        onOpen={() => setOpen(open === "others" ? null : "others")}
        open={open === "others"}
        onRun={(f) => run("others", f)}
        busy={busy}
      />
      <ExportButton
        label="All Registrations"
        primary
        onOpen={() => setOpen(open === "all" ? null : "all")}
        open={open === "all"}
        onRun={(f) => run("all", f)}
        busy={busy}
      />
    </div>
  );
}

function ExportButton({
  label,
  onOpen,
  open,
  onRun,
  busy,
  primary,
}: {
  label: string;
  onOpen: () => void;
  open: boolean;
  onRun: (f: "xlsx" | "csv" | "pdf") => void;
  busy: boolean;
  primary?: boolean;
}) {
  return (
    <div className="relative">
      <button
        onClick={onOpen}
        disabled={busy}
        className={
          primary
            ? "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gradient-to-r from-plasma to-lumen text-void hover:opacity-90 transition-opacity disabled:opacity-50"
            : "inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm border border-white/[0.08] text-fg hover:border-white/20 disabled:opacity-50"
        }
      >
        <Download size={13} />
        {label}
        <ChevronDown size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="absolute z-30 right-0 mt-2 w-44 rounded-xl border border-white/[0.06] bg-ink shadow-xl overflow-hidden"
          >
            <MenuItem icon={<FileSpreadsheet size={13} />} label="Excel (.xlsx)" onClick={() => onRun("xlsx")} />
            <MenuItem icon={<FileText size={13} />} label="CSV" onClick={() => onRun("csv")} />
            <MenuItem icon={<FileType2 size={13} />} label="PDF" onClick={() => onRun("pdf")} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MenuItem({ icon, label, onClick }: { icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full text-left flex items-center gap-2 px-3 py-2 text-sm hover:bg-white/[0.04] transition-colors">
      <span className="text-plasma">{icon}</span>
      {label}
    </button>
  );
}
