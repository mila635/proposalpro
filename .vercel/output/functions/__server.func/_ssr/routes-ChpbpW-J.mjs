import { o as __toESM } from "../_runtime.mjs";
import { N as require_react, g as require_jsx_runtime, h as require_react_dom } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Calendar, a as Search, c as List, d as FileText, f as FileDown, g as CircleCheck, h as Clock, i as Tag, l as LayoutGrid, m as DollarSign, n as Trash2, o as Plus, p as Download, r as Target, s as Pencil, t as TrendingUp, u as FileType, v as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-ChpbpW-J.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = require_react_dom();
var supabase = createClient("https://egqvyibmzxzospvdwydr.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVncXZ5aWJtenh6b3NwdmR3eWRyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ5NTY4MDQsImV4cCI6MjEwMDUzMjgwNH0.8T-UScSKb5WtP0lEP3g_qOCpaK1ZlNmj0lZLG5sSO8s");
var STATUS_CONFIG = {
	draft: {
		label: "Draft",
		color: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
		dot: "bg-slate-400"
	},
	sent: {
		label: "Sent",
		color: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
		dot: "bg-blue-500"
	},
	won: {
		label: "Won",
		color: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
		dot: "bg-emerald-500"
	},
	lost: {
		label: "Lost",
		color: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
		dot: "bg-rose-500"
	}
};
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function formatCurrency(value) {
	if (value == null) return "—";
	return new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: "USD",
		maximumFractionDigits: 0
	}).format(value);
}
function formatDate(date) {
	if (!date) return "—";
	return new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		year: "numeric"
	}).format(new Date(date));
}
function formatRelativeTime(date) {
	if (!date) return "";
	const diff = Date.now() - new Date(date).getTime();
	const minutes = Math.floor(diff / 6e4);
	const hours = Math.floor(diff / 36e5);
	const days = Math.floor(diff / 864e5);
	if (minutes < 1) return "just now";
	if (minutes < 60) return `${minutes}m ago`;
	if (hours < 24) return `${hours}h ago`;
	if (days < 30) return `${days}d ago`;
	return formatDate(date);
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]", {
	variants: {
		variant: {
			default: "bg-slate-900 text-white shadow-sm hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",
			outline: "border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800",
			ghost: "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
			destructive: "bg-rose-600 text-white shadow-sm hover:bg-rose-700",
			subtle: "bg-slate-100 text-slate-900 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
		},
		size: {
			default: "h-10 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-12 rounded-lg px-8 text-base",
			icon: "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
	ref,
	className: cn(buttonVariants({
		variant,
		size,
		className
	})),
	...props
}));
Button.displayName = "Button";
var Input = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
	ref,
	className: cn("flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500", className),
	...props
}));
Input.displayName = "Input";
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
	ref,
	className: cn("flex min-h-[80px] w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500", className),
	...props
}));
Textarea.displayName = "Textarea";
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-sm font-medium leading-none text-slate-900 dark:text-slate-100", className),
		...props
	});
}
var Select = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
	ref,
	className: cn("flex h-10 w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100", className),
	...props,
	children
}));
Select.displayName = "Select";
function Badge({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium", className),
		...props
	});
}
function Card({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900", className),
		...props
	});
}
function CardHeader({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("flex flex-col space-y-1.5 p-6", className),
		...props
	});
}
function CardTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: cn("text-lg font-semibold leading-none tracking-tight", className),
		...props
	});
}
function CardContent({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("p-6 pt-0", className),
		...props
	});
}
function Dialog({ open, onClose, children, className }) {
	import_react.useEffect(() => {
		if (!open) return;
		const handler = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handler);
		document.body.style.overflow = "hidden";
		return () => {
			window.removeEventListener("keydown", handler);
			document.body.style.overflow = "";
		};
	}, [open, onClose]);
	if (!open || typeof document === "undefined") return null;
	return (0, import_react_dom.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "fixed inset-0 bg-slate-900/50 backdrop-blur-sm",
			onClick: onClose
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: cn("relative z-50 mx-4 w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900", className),
			children
		})]
	}), document.body);
}
function DialogTitle({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: cn("text-lg font-semibold text-slate-900 dark:text-slate-100", className),
		...props
	});
}
function DialogDescription({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: cn("mt-1 text-sm text-slate-500 dark:text-slate-400", className),
		...props
	});
}
function buildFullContent(proposal, sections) {
	const parts = [];
	parts.push(`# ${proposal.title || "Untitled Proposal"}`);
	parts.push("");
	if (proposal.client_name) parts.push(`**Client:** ${proposal.client_name}`);
	if (proposal.value != null) parts.push(`**Value:** $${proposal.value.toLocaleString()}`);
	if (proposal.due_date) parts.push(`**Due Date:** ${proposal.due_date}`);
	parts.push("");
	if (proposal.content) {
		parts.push(proposal.content);
		parts.push("");
	}
	const sorted = [...sections].sort((a, b) => a.position - b.position);
	for (const section of sorted) {
		parts.push(`## ${section.title}`);
		parts.push("");
		parts.push(section.content);
		parts.push("");
	}
	return parts.join("\n");
}
function exportAsMarkdown(proposal, sections) {
	const content = buildFullContent(proposal, sections);
	downloadBlob(new Blob([content], { type: "text/markdown" }), `${slugify(proposal.title)}.md`);
}
async function exportAsPdf(proposal, sections) {
	const { jsPDF } = await import("../_libs/jspdf.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()));
	const doc = new jsPDF({
		unit: "pt",
		format: "letter"
	});
	const margin = 56;
	const pageWidth = doc.internal.pageSize.getWidth();
	const pageHeight = doc.internal.pageSize.getHeight();
	const maxWidth = pageWidth - margin * 2;
	let y = margin;
	const addHeading = (text, size, bold) => {
		doc.setFont("helvetica", bold ? "bold" : "normal");
		doc.setFontSize(size);
		const lines = doc.splitTextToSize(text, maxWidth);
		for (const line of lines) {
			if (y > pageHeight - margin) {
				doc.addPage();
				y = margin;
			}
			doc.text(line, margin, y);
			y += size * 1.4;
		}
		y += 6;
	};
	const addParagraph = (text) => {
		doc.setFont("helvetica", "normal");
		doc.setFontSize(11);
		const paragraphs = text.split("\n");
		for (const para of paragraphs) {
			const lines = doc.splitTextToSize(para || " ", maxWidth);
			for (const line of lines) {
				if (y > pageHeight - margin) {
					doc.addPage();
					y = margin;
				}
				doc.text(line, margin, y);
				y += 16;
			}
		}
		y += 8;
	};
	addHeading(proposal.title || "Untitled Proposal", 22, true);
	const meta = [];
	if (proposal.client_name) meta.push(`Client: ${proposal.client_name}`);
	if (proposal.value != null) meta.push(`Value: $${proposal.value.toLocaleString()}`);
	if (proposal.due_date) meta.push(`Due: ${proposal.due_date}`);
	if (meta.length) {
		doc.setFontSize(11);
		doc.setFont("helvetica", "italic");
		for (const m of meta) {
			doc.text(m, margin, y);
			y += 16;
		}
		y += 12;
	}
	if (proposal.content) addParagraph(proposal.content);
	const sorted = [...sections].sort((a, b) => a.position - b.position);
	for (const section of sorted) {
		addHeading(section.title, 14, true);
		addParagraph(section.content);
	}
	doc.save(`${slugify(proposal.title)}.pdf`);
}
async function exportAsDocx(proposal, sections) {
	const { Document, Packer, Paragraph, HeadingLevel, TextRun } = await import("../_libs/docx.mjs").then((n) => n.t);
	const children = [];
	children.push(new Paragraph({
		heading: HeadingLevel.HEADING_ONE,
		children: [new TextRun({
			text: proposal.title || "Untitled Proposal",
			bold: true
		})]
	}));
	const meta = [];
	if (proposal.client_name) meta.push(`Client: ${proposal.client_name}`);
	if (proposal.value != null) meta.push(`Value: $${proposal.value.toLocaleString()}`);
	if (proposal.due_date) meta.push(`Due: ${proposal.due_date}`);
	if (meta.length) children.push(new Paragraph({ children: [new TextRun({
		text: meta.join("  |  "),
		italics: true
	})] }));
	children.push(new Paragraph({ children: [] }));
	if (proposal.content) for (const para of proposal.content.split("\n")) children.push(new Paragraph({ children: [new TextRun({ text: para })] }));
	const sorted = [...sections].sort((a, b) => a.position - b.position);
	for (const section of sorted) {
		children.push(new Paragraph({
			heading: HeadingLevel.HEADING_TWO,
			children: [new TextRun({
				text: section.title,
				bold: true
			})]
		}));
		for (const para of section.content.split("\n")) children.push(new Paragraph({ children: [new TextRun({ text: para })] }));
	}
	const doc = new Document({ sections: [{
		properties: {},
		children
	}] });
	downloadBlob(await Packer.toBlob(doc), `${slugify(proposal.title)}.docx`);
}
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}
function slugify(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "proposal";
}
function App() {
	const [view, setView] = (0, import_react.useState)("dashboard");
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [proposals, setProposals] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [search, setSearch] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [layout, setLayout] = (0, import_react.useState)("grid");
	const [showNewDialog, setShowNewDialog] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		loadProposals();
	}, []);
	async function loadProposals() {
		setLoading(true);
		const { data, error } = await supabase.from("proposals").select("*").order("updated_at", { ascending: false });
		if (error) console.error("Failed to load proposals:", error);
		else setProposals(data ?? []);
		setLoading(false);
	}
	const filtered = (0, import_react.useMemo)(() => {
		return proposals.filter((p) => {
			const matchesSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.client_name.toLowerCase().includes(search.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
			const matchesStatus = statusFilter === "all" || p.status === statusFilter;
			return matchesSearch && matchesStatus;
		});
	}, [
		proposals,
		search,
		statusFilter
	]);
	const stats = (0, import_react.useMemo)(() => {
		const total = proposals.length;
		const won = proposals.filter((p) => p.status === "won");
		const sent = proposals.filter((p) => p.status === "sent");
		const draft = proposals.filter((p) => p.status === "draft");
		const wonValue = won.reduce((sum, p) => sum + (p.value ?? 0), 0);
		const pipelineValue = sent.reduce((sum, p) => sum + (p.value ?? 0), 0);
		const winRate = won.length + sent.filter((p) => p.status === "lost").length + won.length ? Math.round(won.length / (won.length + proposals.filter((p) => p.status === "lost").length) * 100) || 0 : 0;
		return {
			total,
			wonCount: won.length,
			sentCount: sent.length,
			draftCount: draft.length,
			wonValue,
			pipelineValue,
			winRate
		};
	}, [proposals]);
	function openEditor(id) {
		setEditingId(id);
		setView("editor");
	}
	function goDashboard() {
		setView("dashboard");
		setEditingId(null);
		loadProposals();
	}
	async function createProposal(data) {
		const { data: row, error } = await supabase.from("proposals").insert({
			title: data.title,
			client_name: data.client_name,
			status: "draft",
			content: "",
			tags: []
		}).select().single();
		if (error) {
			console.error(error);
			return;
		}
		setShowNewDialog(false);
		openEditor(row.id);
	}
	async function deleteProposal(id) {
		const { error } = await supabase.from("proposals").delete().eq("id", id);
		if (error) {
			console.error(error);
			return;
		}
		setProposals((prev) => prev.filter((p) => p.id !== id));
	}
	if (view === "editor" && editingId) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProposalEditor, {
		proposalId: editingId,
		onBack: goDashboard
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 dark:bg-slate-950",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-bold tracking-tight text-slate-900 dark:text-white",
							children: "ProposalPro"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "Proposal management workspace"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => setShowNewDialog(true),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "New Proposal"]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-7xl px-4 py-8 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" }),
								label: "Total Proposals",
								value: String(stats.total),
								color: "text-slate-600 dark:text-slate-300"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "h-5 w-5" }),
								label: "Pipeline Value",
								value: formatCurrency(stats.pipelineValue),
								color: "text-blue-600 dark:text-blue-400"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "h-5 w-5" }),
								label: "Won Value",
								value: formatCurrency(stats.wonValue),
								color: "text-emerald-600 dark:text-emerald-400"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
								icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-5 w-5" }),
								label: "Win Rate",
								value: `${stats.winRate}%`,
								color: "text-amber-600 dark:text-amber-400"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1 max-w-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									placeholder: "Search proposals, clients, tags...",
									value: search,
									onChange: (e) => setSearch(e.target.value),
									className: "pl-9"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: statusFilter,
								onChange: (e) => setStatusFilter(e.target.value),
								className: "w-auto",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "All Status"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "draft",
										children: "Draft"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "sent",
										children: "Sent"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "won",
										children: "Won"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "lost",
										children: "Lost"
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLayout("grid"),
								className: cn("rounded-md p-1.5 transition-colors", layout === "grid" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGrid, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								onClick: () => setLayout("list"),
								className: cn("rounded-md p-1.5 transition-colors", layout === "list" ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "text-slate-500 hover:text-slate-700 dark:text-slate-400"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, { className: "h-4 w-4" })
							})]
						})]
					}),
					loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex items-center justify-center py-20",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" })
					}) : filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { onCreate: () => setShowNewDialog(true) }) : layout === "grid" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: filtered.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProposalCard, {
							proposal: p,
							onOpen: () => openEditor(p.id),
							onDelete: () => deleteProposal(p.id)
						}, p.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900",
						children: filtered.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProposalRow, {
							proposal: p,
							onOpen: () => openEditor(p.id),
							onDelete: () => deleteProposal(p.id),
							isLast: i === filtered.length - 1
						}, p.id))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewProposalDialog, {
				open: showNewDialog,
				onClose: () => setShowNewDialog(false),
				onCreate: createProposal
			})
		]
	});
}
function StatCard({ icon, label, value, color }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, {
		className: "p-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-500 dark:text-slate-400",
				children: label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-2xl font-bold text-slate-900 dark:text-white",
				children: value
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: cn("rounded-lg bg-slate-50 p-2.5 dark:bg-slate-800", color),
				children: icon
			})]
		})
	}) });
}
function ProposalCard({ proposal, onOpen, onDelete }) {
	const cfg = STATUS_CONFIG[proposal.status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "group cursor-pointer transition-all hover:shadow-md hover:ring-1 hover:ring-slate-200 dark:hover:ring-slate-700",
		onClick: onOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
			className: "pb-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
						className: "truncate text-base",
						children: proposal.title || "Untitled Proposal"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-slate-500 dark:text-slate-400",
						children: proposal.client_name || "No client"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
					className: cfg.color,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", cfg.dot) }), cfg.label]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
			className: "pt-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400",
					children: [
						proposal.value != null && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "h-3 w-3" }), formatCurrency(proposal.value)]
						}),
						proposal.due_date && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "h-3 w-3" }), formatDate(proposal.due_date)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), formatRelativeTime(proposal.updated_at)]
						})
					]
				}),
				proposal.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex flex-wrap gap-1.5",
					children: proposal.tags.slice(0, 3).map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-400",
						children: tag
					}, tag))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "h-8 w-8",
						onClick: (e) => {
							e.stopPropagation();
							onOpen();
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "h-8 w-8 text-rose-600 hover:bg-rose-50 hover:text-rose-700",
						onClick: (e) => {
							e.stopPropagation();
							if (confirm("Delete this proposal?")) onDelete();
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
					})]
				})
			]
		})]
	});
}
function ProposalRow({ proposal, onOpen, onDelete, isLast }) {
	const cfg = STATUS_CONFIG[proposal.status];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("flex cursor-pointer items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50", !isLast && "border-b border-slate-100 dark:border-slate-800"),
		onClick: onOpen,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5 text-slate-500 dark:text-slate-400" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-medium text-slate-900 dark:text-white",
					children: proposal.title || "Untitled Proposal"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-sm text-slate-500 dark:text-slate-400",
					children: proposal.client_name || "No client"
				})]
			}),
			proposal.value != null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-sm font-medium text-slate-700 dark:text-slate-300 sm:block",
				children: formatCurrency(proposal.value)
			}),
			proposal.due_date && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hidden text-sm text-slate-500 dark:text-slate-400 md:block",
				children: formatDate(proposal.due_date)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
				className: cfg.color,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: cn("h-1.5 w-1.5 rounded-full", cfg.dot) }), cfg.label]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				size: "icon",
				className: "h-8 w-8 shrink-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700",
				onClick: (e) => {
					e.stopPropagation();
					if (confirm("Delete this proposal?")) onDelete();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
			})
		]
	});
}
function EmptyState({ onCreate }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-20 dark:border-slate-700 dark:bg-slate-900",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-8 w-8 text-slate-400" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-4 text-lg font-semibold text-slate-900 dark:text-white",
				children: "No proposals yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-slate-500 dark:text-slate-400",
				children: "Create your first proposal to get started."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				className: "mt-6",
				onClick: onCreate,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Create Proposal"]
			})
		]
	});
}
function NewProposalDialog({ open, onClose, onCreate }) {
	const [title, setTitle] = (0, import_react.useState)("");
	const [clientName, setClientName] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open,
		onClose,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "Create New Proposal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Start with a title and client name. You can add content and sections next." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "title",
						children: "Proposal Title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "title",
						placeholder: "e.g. Website Redesign Proposal",
						value: title,
						onChange: (e) => setTitle(e.target.value),
						autoFocus: true
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "client",
						children: "Client Name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "client",
						placeholder: "e.g. Acme Corporation",
						value: clientName,
						onChange: (e) => setClientName(e.target.value)
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex justify-end gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: onClose,
					children: "Cancel"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => onCreate({
						title: title.trim(),
						client_name: clientName.trim()
					}),
					disabled: !title.trim(),
					children: "Create"
				})]
			})
		]
	});
}
function ProposalEditor({ proposalId, onBack }) {
	const [proposal, setProposal] = (0, import_react.useState)(null);
	const [sections, setSections] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [tagInput, setTagInput] = (0, import_react.useState)("");
	const [exporting, setExporting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		loadAll();
	}, [proposalId]);
	async function loadAll() {
		setLoading(true);
		const [{ data: pData }, { data: sData }] = await Promise.all([supabase.from("proposals").select("*").eq("id", proposalId).maybeSingle(), supabase.from("proposal_sections").select("*").eq("proposal_id", proposalId).order("position", { ascending: true })]);
		if (pData) setProposal(pData);
		setSections(sData ?? []);
		setLoading(false);
	}
	async function saveProposal(updates) {
		if (!proposal) return;
		setSaving(true);
		const { error } = await supabase.from("proposals").update({
			...updates,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", proposal.id);
		if (!error) setProposal({
			...proposal,
			...updates
		});
		setSaving(false);
	}
	async function addSection() {
		if (!proposal) return;
		const position = sections.length;
		const { data, error } = await supabase.from("proposal_sections").insert({
			proposal_id: proposal.id,
			title: "New Section",
			content: "",
			position
		}).select().single();
		if (!error && data) setSections([...sections, data]);
	}
	async function updateSection(id, updates) {
		setSections((prev) => prev.map((s) => s.id === id ? {
			...s,
			...updates
		} : s));
		await supabase.from("proposal_sections").update({
			...updates,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		}).eq("id", id);
	}
	async function deleteSection(id) {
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
	function removeTag(tag) {
		if (!proposal) return;
		saveProposal({ tags: proposal.tags.filter((t) => t !== tag) });
	}
	async function handleExport(format) {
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
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-8 w-8 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900 dark:border-slate-700 dark:border-t-white" })
	});
	if (!proposal) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col items-center justify-center bg-slate-50 dark:bg-slate-950",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-slate-500",
			children: "Proposal not found."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: onBack,
			children: "Back to Dashboard"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-slate-50 dark:bg-slate-950",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						onClick: onBack,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-5 w-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "truncate text-base font-semibold text-slate-900 dark:text-white",
							children: proposal.title || "Untitled Proposal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: saving ? "Saving..." : "Saved"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex h-10 cursor-pointer list-none items-center gap-2 rounded-lg bg-slate-900 px-4 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), "Export"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute right-0 top-full z-50 mt-1 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-800 dark:bg-slate-900",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleExport("pdf"),
										disabled: exporting,
										className: "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileDown, { className: "h-4 w-4" }), " PDF Document"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleExport("docx"),
										disabled: exporting,
										className: "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileType, { className: "h-4 w-4" }), " Word Document"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => handleExport("md"),
										disabled: exporting,
										className: "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-4 w-4" }), " Markdown"]
									})
								]
							})]
						})
					})
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto max-w-5xl px-4 py-8 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Proposal Details" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardContent, {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "p-title",
									children: "Title"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "p-title",
									value: proposal.title,
									onChange: (e) => {
										setProposal({
											...proposal,
											title: e.target.value
										});
										saveProposal({ title: e.target.value });
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "p-client",
											children: "Client Name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "p-client",
											value: proposal.client_name,
											onChange: (e) => {
												setProposal({
													...proposal,
													client_name: e.target.value
												});
												saveProposal({ client_name: e.target.value });
											}
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "p-status",
											children: "Status"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											id: "p-status",
											value: proposal.status,
											onChange: (e) => {
												const status = e.target.value;
												setProposal({
													...proposal,
													status
												});
												saveProposal({ status });
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "draft",
													children: "Draft"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "sent",
													children: "Sent"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "won",
													children: "Won"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "lost",
													children: "Lost"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "p-value",
											children: "Deal Value ($)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "p-value",
											type: "number",
											value: proposal.value ?? "",
											onChange: (e) => {
												const val = e.target.value ? Number(e.target.value) : null;
												setProposal({
													...proposal,
													value: val
												});
												saveProposal({ value: val });
											}
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "p-due",
											children: "Due Date"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "p-due",
											type: "date",
											value: proposal.due_date ?? "",
											onChange: (e) => {
												const val = e.target.value || null;
												setProposal({
													...proposal,
													due_date: val
												});
												saveProposal({ due_date: val });
											}
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Tags" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [proposal.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										onClick: () => removeTag(tag),
										className: "inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 transition-colors hover:bg-rose-100 hover:text-rose-700 dark:bg-slate-800 dark:text-slate-400",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { className: "h-3 w-3" }),
											tag,
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-slate-400",
												children: "x"
											})
										]
									}, tag)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center gap-1",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											placeholder: "Add tag...",
											value: tagInput,
											onChange: (e) => setTagInput(e.target.value),
											onKeyDown: (e) => {
												if (e.key === "Enter") {
													e.preventDefault();
													addTag();
												}
											},
											className: "h-8 w-32 text-xs"
										})
									})]
								})]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "mb-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Overview" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						placeholder: "Write an executive summary or overview of the proposal...",
						value: proposal.content,
						onChange: (e) => {
							setProposal({
								...proposal,
								content: e.target.value
							});
							saveProposal({ content: e.target.value });
						},
						className: "min-h-[150px]"
					}) })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-semibold text-slate-900 dark:text-white",
						children: "Sections"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						size: "sm",
						onClick: addSection,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), "Add Section"]
					})]
				}),
				sections.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center dark:border-slate-700 dark:bg-slate-900",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-500 dark:text-slate-400",
						children: "No sections yet. Add sections like Executive Summary, Scope, Pricing, etc."
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: sections.map((section, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardHeader, {
						className: "pb-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400",
									children: i + 1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: section.title,
									onChange: (e) => updateSection(section.id, { title: e.target.value }),
									className: "flex-1 border-none bg-transparent text-base font-semibold shadow-none focus-visible:ring-1",
									placeholder: "Section title"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "h-8 w-8 shrink-0 text-rose-600 hover:bg-rose-50 hover:text-rose-700",
									onClick: () => deleteSection(section.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardContent, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						value: section.content,
						onChange: (e) => updateSection(section.id, { content: e.target.value }),
						placeholder: "Write the section content...",
						className: "min-h-[100px]"
					}) })] }, section.id))
				})
			]
		})]
	});
}
var SplitComponent = App;
//#endregion
export { SplitComponent as component };
