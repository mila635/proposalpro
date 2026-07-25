import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type ProposalStatus = "draft" | "sent" | "won" | "lost";

export interface Proposal {
  id: string;
  title: string;
  client_name: string;
  status: ProposalStatus;
  content: string;
  value: number | null;
  due_date: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface ProposalSection {
  id: string;
  proposal_id: string;
  title: string;
  content: string;
  position: number;
  created_at: string;
  updated_at: string;
}

export const STATUS_CONFIG: Record<
  ProposalStatus,
  { label: string; color: string; dot: string }
> = {
  draft: {
    label: "Draft",
    color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
    dot: "bg-slate-400",
  },
  sent: {
    label: "Sent",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  won: {
    label: "Won",
    color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
  lost: {
    label: "Lost",
    color: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
    dot: "bg-rose-500",
  },
};
