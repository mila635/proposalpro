import { useEffect, useMemo, useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Trash2,
  Pencil,
  Download,
  ArrowLeft,
  Tag,
  DollarSign,
  Calendar,
  LayoutGrid,
  List,
  TrendingUp,
  Target,
  CheckCircle2,
  Clock,
  FileDown,
  FileType,
} from "lucide-react";
import {
  supabase,
  type Proposal,
  type ProposalSection,
  type ProposalStatus,
  STATUS_CONFIG,
} from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  formatCurrency,
  formatDate,
  formatRelativeTime,
  cn,
} from "@/lib/utils";
import {
  exportAsMarkdown,
  exportAsPdf,
  exportAsDocx,
} from "@/lib/export";

type View = "dashboard" | "editor";

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProposalStatus | "all">("all");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [showNewDialog, setShowNewDialog] = useState(false);

  useEffect(() => {
    loadProposals();
  }, []);

  async function loadProposals() {
    setLoading(true);
    const { data, error } = await supabase
      .from("proposals")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) {
      console.error("Failed to load proposals:", error);
    } else {
      setProposals((data as Proposal[]) ?? []);
    }
    setLoading(false);
  }

  const filtered = useMemo(() => {
    return proposals.filter((p) => {
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.client_name.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const matchesStatus =
        statusFilter === "all" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [proposals, search, statusFilter]);

  const stats = useMemo(() => {
    const total = proposals.length;
    const won = proposals.filter((p) => p.status === "won");
    const sent = proposals.filter((p) => p.status === "sent");
    const draft = proposals.filter((p) => p.status === "draft");
    const wonValue = won.reduce((sum, p) => sum + (p.value ?? 0), 0);
    const pipelineValue = sent.reduce((sum, p) => sum + (p.value ?? 0), 0);
    const winRate = won.length + sent.filter((p) => p.status === "lost").length + won.length
      ? Math.round((won.length / (won.length + proposals.filter((p) => p.status === "lost").length)) * 100) || 0
      : 0;
    return { total, wonCount: won.length, sentCount: sent.length, draftCount: draft.length, wonValue, pipelineValue, winRate };
  }, [proposals]);

  function openEditor(id: string) {
    setEditingId(id);
    setView("editor");
  }

  function goDashboard() {
    setView("dashboard");
    setEditingId(null);
    loadProposals();
  }

  async function createProposal(data: { title: string; client_name: string }) {
    const { data: row, error } = await supabase
      .from("proposals")
      .insert({
        title: data.title,
        client_name: data.client_name,
        status: "draft",
        content: "",
        tags: [],
      })
      .select()
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setShowNewDialog(false);
    openEditor((row as Proposal).id);
  }

  async function deleteProposal(id: string) {
    const { error } = await supabase.from("proposals").delete().eq("id", id);
    if (error) {
      console.error(error);
      return;
    }
    setProposals((prev) => prev.filter((p) => p.id !== id));
  }

  if (view === "editor" && editingId) {
    return (
      <ProposalEditor
        proposalId={editingId}
        onBack={goDashboard}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                ProposalPro
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Proposal management workspace
              </p>
            </div>
          </div>
          <Button onClick={() => setShowNewDialog(true)}>
            <Plus className="h-4 w-4" />
            New Proposal
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard
            icon={<FileText className="h-5 w-5" />}
            label="Total Proposals"
            value={String(stats.total)}
            color="text-slate-600 dark:text-slate-300"
          />
          <StatCard
            icon={<TrendingUp className="h-5 w-5" />}
            label="Pipeline Value"
            value={formatCurrency(stats.pipelineValue)}
            color="text-blue-600 dark:text-blue-400"
          />
          <StatCard
            icon={<Target className="h-5 w-5" />}
            label="Won Value"
            value={formatCurrency(stats.wonValue)}
            color="text-emerald-600 dark:text-emerald-400"
          />
          <StatCard
            icon={<CheckCircle2 className="h-5 w-5" />}
            label="Win Rate"
            value={`${stats.winRate}%`}
            color="text-amber-600 dark:text-amber-400"
          />
        </div>

        {/* Controls */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search proposals, clients, tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value as ProposalStatus | "all")
              }
              className="w-auto"
            >
              <option value="all">All Status</option>
              <option value="draft">Draft</option>
              <option value="sent">Sent</option>
              <option value="won">Won</option>
              <option value="lost">Lost</option>
            </Select>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
            <button
              onClick={() => setLayout("grid")}
              className={cn(
                "rounded-md p-1.5 transition-colors",
                layout === "grid"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400",
              )}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setLayout("list")}
              className={cn(
                "rounded-md p-1.5 transition-colors",
                layout === "list"
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400",
              )}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Proposals */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" />
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState onCreate={() => setShowNewDialog(true)} />
        ) : layout === "grid" ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProposalCard
                key={p.id}
                proposal={p}
                onOpen={() => openEditor(p.id)}
                onDelete={() => deleteProposal(p.id)}
              />
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            {filtered.map((p, i) => (
              <ProposalRow
                key={p.id}
                proposal={p}
                onOpen={() => openEditor(p.id)}
                onDelete={() => deleteProposal(p.id)}
                isLast={i === filtered.length - 1}
              />
            ))}
          </div>
        )}
      </main>

      {/* New Proposal Dialog */}
      <NewProposalDialog
        open={showNewDialog}
        onClose={() => setShowNewDialog(false)}
        onCreate={createProposal}
      />
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
              {value}
            </p>
          </div>
          <div className={cn("rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800", color)}>
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ProposalCard({
  proposal,
  onOpen,
  onDelete,
}: {
  proposal: Proposal;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const cfg = STATUS_CONFIG[proposal.status];
  return (
    <Card
      className="group cursor-pointer transition-all hover:shadow-md hover:ring-1 hover:ring-slate-200 dark:hover:ring-slate-700"
      onClick={onOpen}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <CardTitle className="truncate text-base">
              {proposal.title || "Untitled Proposal"}
            </CardTitle>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {proposal.client_name || "No client"}
            </p>
          </div>
          <Badge className={cfg.color}>
            <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
            {cfg.label}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          {proposal.value != null && (
            <span className="flex items-center gap-1">
              <DollarSign className="h-3 w-3" />
              {formatCurrency(proposal.value)}
            </span>
          )}
          {proposal.due_date && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {formatDate(proposal.due_date)}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {formatRelativeTime(proposal.updated_at)}
          </span>
        </div>
        {proposal.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {proposal.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onOpen();
            }}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
            onClick={(e) => {
              e.stopPropagation();
              if (confirm("Delete this proposal?")) onDelete();
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function ProposalRow({
  proposal,
  onOpen,
  onDelete,
  isLast,
}: {
  proposal: Proposal;
  onOpen: () => void;
  onDelete: () => void;
  isLast: boolean;
}) {
  const cfg = STATUS_CONFIG[proposal.status];
  return (
    <div
      className={cn(
        "flex cursor-pointer items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50",
        !isLast && "border-b border-slate-100 dark:border-slate-800",
      )}
      onClick={onOpen}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
        <FileText className="h-5 w-5 text-slate-500 dark:text-slate-400" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-slate-900 dark:text-white">
          {proposal.title || "Untitled Proposal"}
        </p>
        <p className="truncate text-sm text-slate-500 dark:text-slate-400">
          {proposal.client_name || "No client"}
        </p>
      </div>
      {proposal.value != null && (
        <span className="hidden text-sm font-medium text-slate-700 dark:text-slate-300 sm:block">
          {formatCurrency(proposal.value)}
        </span>
      )}
      {proposal.due_date && (
        <span className="hidden text-sm text-slate-500 dark:text-slate-400 md:block">
          {formatDate(proposal.due_date)}
        </span>
      )}
      <Badge className={cfg.color}>
        <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
        {cfg.label}
      </Badge>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
        onClick={(e) => {
          e.stopPropagation();
          if (confirm("Delete this proposal?")) onDelete();
        }}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

function EmptyState({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-20 dark:border-slate-700 dark:bg-slate-900">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
        <FileText className="h-8 w-8 text-slate-400" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-white">
        No proposals yet
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Create your first proposal to get started.
      </p>
      <Button className="mt-6" onClick={onCreate}>
        <Plus className="h-4 w-4" />
        Create Proposal
      </Button>
    </div>
  );
}

function NewProposalDialog({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { title: string; client_name: string }) => void;
}) {
  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Create New Proposal</DialogTitle>
      <DialogDescription>
        Start with a title and client name. You can add content and sections next.
      </DialogDescription>
      <div className="mt-4 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Proposal Title</Label>
          <Input
            id="title"
            placeholder="e.g. Website Redesign Proposal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="client">Client Name</Label>
          <Input
            id="client"
            placeholder="e.g. Acme Corporation"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button
          onClick={() => onCreate({ title: title.trim(), client_name: clientName.trim() })}
          disabled={!title.trim()}
        >
          Create
        </Button>
      </div>
    </Dialog>
  );
}

// --- Proposal Editor ---

function ProposalEditor({
  proposalId,
  onBack,
}: {
  proposalId: string;
  onBack: () => void;
}) {
  const [proposal, setProposal] = useState<Proposal | null>(null);
  const [sections, setSections] = useState<ProposalSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    loadAll();
  }, [proposalId]);

  async function loadAll() {
    setLoading(true);
    const [{ data: pData }, { data: sData }] = await Promise.all([
      supabase.from("proposals").select("*").eq("id", proposalId).maybeSingle(),
      supabase
        .from("proposal_sections")
        .select("*")
        .eq("proposal_id", proposalId)
        .order("position", { ascending: true }),
    ]);
    if (pData) setProposal(pData as Proposal);
    setSections((sData as ProposalSection[]) ?? []);
    setLoading(false);
  }

  async function saveProposal(updates: Partial<Proposal>) {
    if (!proposal) return;
    setSaving(true);
    const { error } = await supabase
      .from("proposals")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", proposal.id);
    if (!error) setProposal({ ...proposal, ...updates });
    setSaving(false);
  }

  async function addSection() {
    if (!proposal) return;
    const position = sections.length;
    const { data, error } = await supabase
      .from("proposal_sections")
      .insert({
        proposal_id: proposal.id,
        title: "New Section",
        content: "",
        position,
      })
      .select()
      .single();
    if (!error && data) {
      setSections([...sections, data as ProposalSection]);
    }
  }

  async function updateSection(id: string, updates: Partial<ProposalSection>) {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    );
    await supabase
      .from("proposal_sections")
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq("id", id);
  }

  async function deleteSection(id: string) {
    await supabase.from("proposal_sections").delete().eq("id", id);
    setSections((prev) => prev.filter((s) => s.id !== id));
  }

  function addTag() {
    if (!proposal || !tagInput.trim()) return;
    const tag = tagInput.trim();
    if (proposal.tags.includes(tag)) return;
    const tags = [...proposal.tags, tag];
    setTagInput("");
    saveProposal({ tags });
  }

  function removeTag(tag: string) {
    if (!proposal) return;
    saveProposal({ tags: proposal.tags.filter((t) => t !== tag) });
  }

  async function handleExport(format: "pdf" | "docx" | "md") {
    if (!proposal) return;
    setExporting(true);
    try {
      if (format === "pdf") await exportAsPdf(proposal, sections);
      else if (format === "docx") await exportAsDocx(proposal, sections);
      else exportAsMarkdown(proposal, sections);
    } catch (err) {
      console.error("Export failed:", err);
    }
    setExporting(false);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" />
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950">
        <p className="text-slate-500">Proposal not found.</p>
        <Button className="mt-4" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Editor Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold text-slate-900 dark:text-white">
                {proposal.title || "Untitled Proposal"}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {saving ? "Saving..." : "Saved"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <details className="group">
                <summary className="flex h-10 cursor-pointer list-none items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100">
                  <Download className="h-4 w-4" />
                  Export
                </summary>
                <div className="absolute right-0 top-full z-50 mt-1 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <button
                    onClick={() => handleExport("pdf")}
                    disabled={exporting}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <FileDown className="h-4 w-4" /> PDF Document
                  </button>
                  <button
                    onClick={() => handleExport("docx")}
                    disabled={exporting}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <FileType className="h-4 w-4" /> Word Document
                  </button>
                  <button
                    onClick={() => handleExport("md")}
                    disabled={exporting}
                    className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <FileText className="h-4 w-4" /> Markdown
                  </button>
                </div>
              </details>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Proposal Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Proposal Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="p-title">Title</Label>
              <Input
                id="p-title"
                value={proposal.title}
                onChange={(e) => {
                  setProposal({ ...proposal, title: e.target.value });
                  saveProposal({ title: e.target.value });
                }}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="p-client">Client Name</Label>
                <Input
                  id="p-client"
                  value={proposal.client_name}
                  onChange={(e) => {
                    setProposal({ ...proposal, client_name: e.target.value });
                    saveProposal({ client_name: e.target.value });
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-status">Status</Label>
                <Select
                  id="p-status"
                  value={proposal.status}
                  onChange={(e) => {
                    const status = e.target.value as ProposalStatus;
                    setProposal({ ...proposal, status });
                    saveProposal({ status });
                  }}
                >
                  <option value="draft">Draft</option>
                  <option value="sent">Sent</option>
                  <option value="won">Won</option>
                  <option value="lost">Lost</option>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-value">Deal Value ($)</Label>
                <Input
                  id="p-value"
                  type="number"
                  value={proposal.value ?? ""}
                  onChange={(e) => {
                    const val = e.target.value ? Number(e.target.value) : null;
                    setProposal({ ...proposal, value: val });
                    saveProposal({ value: val });
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-due">Due Date</Label>
                <Input
                  id="p-due"
                  type="date"
                  value={proposal.due_date ?? ""}
                  onChange={(e) => {
                    const val = e.target.value || null;
                    setProposal({ ...proposal, due_date: val });
                    saveProposal({ due_date: val });
                  }}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex flex-wrap gap-2">
                {proposal.tags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => removeTag(tag)}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 transition-colors hover:bg-rose-100 hover:text-rose-700 dark:bg-slate-800 dark:text-slate-400"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                    <span className="text-slate-400">x</span>
                  </button>
                ))}
                <div className="flex items-center gap-1">
                  <Input
                    placeholder="Add tag..."
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                    className="h-8 w-32 text-xs"
                  />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Overview Content */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Write an executive summary or overview of the proposal..."
              value={proposal.content}
              onChange={(e) => {
                setProposal({ ...proposal, content: e.target.value });
                saveProposal({ content: e.target.value });
              }}
              className="min-h-[150px]"
            />
          </CardContent>
        </Card>

        {/* Sections */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            Sections
          </h2>
          <Button variant="outline" size="sm" onClick={addSection}>
            <Plus className="h-4 w-4" />
            Add Section
          </Button>
        </div>

        {sections.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No sections yet. Add sections like Executive Summary, Scope, Pricing, etc.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {sections.map((section, i) => (
              <Card key={section.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      {i + 1}
                    </span>
                    <Input
                      value={section.title}
                      onChange={(e) =>
                        updateSection(section.id, { title: e.target.value })
                      }
                      className="flex-1 border-none bg-transparent text-base font-semibold shadow-none focus-visible:ring-1"
                      placeholder="Section title"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                      onClick={() => deleteSection(section.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <Textarea
                    value={section.content}
                    onChange={(e) =>
                      updateSection(section.id, { content: e.target.value })
                    }
                    placeholder="Write the section content..."
                    className="min-h-[100px]"
                  />
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
