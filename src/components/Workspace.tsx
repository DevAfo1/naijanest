import {
  cloneElement,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactElement,
} from "react";
import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  Clipboard,
  Home,
  LayoutDashboard,
  ListFilter,
  Mail,
  MessageCircle,
  Plus,
  Search,
  Settings2,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  demoLeads,
  leadStages,
  workspaceStorageKey,
  type LeadStage,
  type PropertyLead,
} from "@/lib/workspace";

type ViewName = "Overview" | "Inquiries" | "Follow-ups" | "Message drafts" | "Reports";

const navigation: { name: ViewName; icon: typeof LayoutDashboard }[] = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Inquiries", icon: UsersRound },
  { name: "Follow-ups", icon: CalendarDays },
  { name: "Message drafts", icon: MessageCircle },
  { name: "Reports", icon: ListFilter },
];

const stageStyles: Record<LeadStage, string> = {
  New: "bg-[#f1eee6] text-[#73664a]",
  Contacted: "bg-[#eaf0ed] text-[#4c7064]",
  Viewing: "bg-[#e7edf5] text-[#4c6484]",
  Offer: "bg-[#f7ecda] text-[#8b6734]",
  Won: "bg-[#e7f1e5] text-[#52764f]",
  Lost: "bg-[#f3e8e5] text-[#9a6358]",
};

const emptyLead: Omit<PropertyLead, "id" | "createdAt"> = {
  name: "",
  email: "",
  phone: "",
  property: "",
  location: "",
  budget: "",
  source: "WhatsApp",
  stage: "New",
  followUp: "",
};

function readLeads(): PropertyLead[] {
  const saved = window.localStorage.getItem(workspaceStorageKey);
  if (!saved) return demoLeads;

  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed)) {
    throw new Error("Saved workspace data is not a lead list.");
  }
  return parsed as PropertyLead[];
}

function formatDueDate(date: string) {
  if (!date) return "No date set";
  const due = new Date(`${date}T12:00:00`);
  const today = new Date();
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const difference = Math.round((due.getTime() - todayDate.getTime()) / 86400000);
  if (difference === 0) return "Today";
  if (difference === 1) return "Tomorrow";
  return due.toLocaleDateString("en-NG", { day: "numeric", month: "short" });
}

function whatsappUrl(phone: string, text = "") {
  const number = phone.replace(/\D/g, "");
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function Workspace() {
  const [leads, setLeads] = useState<PropertyLead[]>(() => {
    try {
      return readLeads();
    } catch (error) {
      console.error("Could not read the saved NaijaNest workspace.", error);
      return demoLeads;
    }
  });
  const [view, setView] = useState<ViewName>("Overview");
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState<LeadStage | "All">("All");
  const [showAddLead, setShowAddLead] = useState(false);
  const [draftLead, setDraftLead] = useState(emptyLead);
  const [selectedLeadId, setSelectedLeadId] = useState("");
  const [messageDraft, setMessageDraft] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(workspaceStorageKey);
      if (saved && !Array.isArray(JSON.parse(saved))) {
        toast.error("Saved workspace data is invalid. The sample workspace is shown.");
      }
    } catch (error) {
      console.error("Could not parse saved NaijaNest workspace data.", error);
      toast.error("Saved workspace data could not be opened. The sample workspace is shown.");
    }
  }, []);

  const saveLeads = (next: PropertyLead[]) => {
    try {
      window.localStorage.setItem(workspaceStorageKey, JSON.stringify(next));
      setLeads(next);
    } catch (error) {
      console.error("Could not save NaijaNest workspace changes.", error);
      toast.error("Could not save changes in this browser. Check available storage.");
    }
  };

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesStage = stageFilter === "All" || lead.stage === stageFilter;
      const matchesSearch =
        !query ||
        [lead.name, lead.email, lead.phone, lead.property, lead.location, lead.source]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesStage && matchesSearch;
    });
  }, [leads, search, stageFilter]);

  const today = new Date().toISOString().slice(0, 10);
  const dueLeads = leads
    .filter((lead) => lead.followUp && lead.followUp <= today && lead.stage !== "Won" && lead.stage !== "Lost")
    .sort((a, b) => a.followUp.localeCompare(b.followUp));
  const selectedLead = leads.find((lead) => lead.id === selectedLeadId) ?? leads[0];
  const activeLeads = leads.filter((lead) => lead.stage !== "Won" && lead.stage !== "Lost");
  const wonLeads = leads.filter((lead) => lead.stage === "Won").length;
  const viewingLeads = leads.filter((lead) => lead.stage === "Viewing").length;
  const openAddLead = () => {
    setDraftLead(emptyLead);
    setShowAddLead(true);
  };

  const createLead = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newLead: PropertyLead = {
      ...draftLead,
      id: `lead-${Date.now()}`,
      name: draftLead.name.trim(),
      property: draftLead.property.trim(),
      location: draftLead.location.trim(),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    saveLeads([newLead, ...leads]);
    setShowAddLead(false);
    toast.success("Inquiry added to your workspace.");
  };

  const updateStage = (id: string, stage: LeadStage) => {
    saveLeads(leads.map((lead) => (lead.id === id ? { ...lead, stage } : lead)));
    toast.success(`Inquiry moved to ${stage.toLowerCase()}.`);
  };

  const updateFollowUp = (id: string, followUp: string) => {
    saveLeads(leads.map((lead) => (lead.id === id ? { ...lead, followUp } : lead)));
  };

  const completeFollowUp = (id: string) => {
    saveLeads(leads.map((lead) => (lead.id === id ? { ...lead, followUp: "" } : lead)));
    toast.success("Follow-up marked complete.");
  };

  const makeDraft = (lead: PropertyLead) => {
    setSelectedLeadId(lead.id);
    setMessageDraft(
      `Hi ${lead.name.split(" ")[0]}, just checking in about the ${lead.property} in ${lead.location}. Is there anything you'd like me to clarify or arrange for you?`,
    );
    setView("Message drafts");
  };

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(messageDraft);
      toast.success("Draft copied to clipboard.");
    } catch (error) {
      console.error("Could not copy the message draft.", error);
      toast.error("Clipboard access is unavailable. Select and copy the draft manually.");
    }
  };

  const exportLeads = () => {
    const columns: (keyof PropertyLead)[] = [
      "name",
      "email",
      "phone",
      "property",
      "location",
      "budget",
      "source",
      "stage",
      "followUp",
      "createdAt",
    ];
    const csv = [
      columns.join(","),
      ...leads.map((lead) =>
        columns
          .map((column) => `"${String(lead[column] ?? "").replace(/"/g, '""')}"`)
          .join(","),
      ),
    ].join("\r\n");
    const file = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = "naijanest-inquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Your inquiry list has been exported.");
  };

  return (
    <div className="min-h-screen bg-[#f7f7f3] text-[#1d302d]">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-[#1d302d12] bg-[#fbfbf8] px-5 py-6 lg:flex">
        <a href="/" className="flex items-center gap-3 px-2">
          <span className="flex size-10 items-center justify-center rounded-[14px] bg-[#244d45] text-[#f3d9a2]">
            <Home className="size-5" />
          </span>
          <span className="font-serif text-xl font-bold tracking-tight">NaijaNest</span>
        </a>
        <div className="mt-10 rounded-2xl bg-[#f0f2ed] p-3.5">
          <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#82908a]">Workspace</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="truncate text-sm font-semibold">Demo property desk</span>
            <ChevronDown className="size-4 shrink-0 text-[#73827b]" />
          </div>
          <p className="mt-1 text-[11px] text-[#78867e]">Nigeria · NGN</p>
        </div>
        <nav className="mt-8 space-y-1" aria-label="Workspace pages">
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              type="button"
              onClick={() => setView(name)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-[13px] font-semibold transition-colors ${
                view === name
                  ? "bg-[#e8eee8] text-[#244d45]"
                  : "text-[#718078] hover:bg-[#f1f3ef] hover:text-[#314b43]"
              }`}
            >
              <Icon className="size-[17px]" strokeWidth={1.8} />
              {name}
              {name === "Follow-ups" && dueLeads.length > 0 && (
                <span className="ml-auto rounded-full bg-[#f0e2c6] px-2 py-0.5 text-[10px] text-[#7b6234]">
                  {dueLeads.length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="mt-auto">
          <div className="rounded-2xl border border-[#e6e9e3] p-4">
            <span className="flex size-8 items-center justify-center rounded-xl bg-[#f4eddd] text-[#9a7843]">
              <Sparkles className="size-4" />
            </span>
            <p className="mt-3 text-xs font-bold">Your free property desk</p>
            <p className="mt-1 text-[11px] leading-5 text-[#7b8880]">
              Leads and drafts stay in this browser. No API key needed.
            </p>
          </div>
          <a href="/" className="mt-4 flex items-center gap-2 px-2 py-2 text-xs font-semibold text-[#6d7b74] hover:text-[#244d45]">
            <ArrowLeft className="size-4" /> Back to NaijaNest
          </a>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 border-b border-[#1d302d10] bg-[#fbfbf8]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-[68px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-7">
            <div className="flex items-center gap-3">
              <a href="/" className="flex size-9 items-center justify-center rounded-xl bg-[#244d45] text-[#f3d9a2] lg:hidden" aria-label="NaijaNest home">
                <Home className="size-4" />
              </a>
              <span className="hidden text-sm font-bold text-[#3d544c] sm:block">Property workspace</span>
              <span className="rounded-full border border-[#e6e9e3] bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.13em] text-[#75867d]">
                Free demo
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={exportLeads}
                className="hidden h-9 items-center gap-2 rounded-full border border-[#e2e7e1] bg-white px-3 text-xs font-semibold text-[#50665c] hover:bg-[#f4f6f2] sm:inline-flex"
              >
                <ArrowDownToLine className="size-3.5" /> Export
              </button>
              <button
                type="button"
                onClick={openAddLead}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-[#244d45] px-4 text-xs font-semibold text-white hover:bg-[#183d36]"
              >
                <Plus className="size-4" /> Add inquiry
              </button>
              <span className="hidden size-9 items-center justify-center rounded-full bg-[#e7eee6] text-[11px] font-bold text-[#486a56] md:flex">NN</span>
            </div>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-[#1d302d0b] px-4 py-2 lg:hidden" aria-label="Mobile workspace pages">
            {navigation.map(({ name, icon: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() => setView(name)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-semibold ${
                  view === name ? "bg-[#e8eee8] text-[#244d45]" : "text-[#718078]"
                }`}
              >
                <Icon className="size-3.5" /> {name}
              </button>
            ))}
          </nav>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 pb-14 pt-8 sm:px-7 sm:pt-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#a17d47]">
                {view === "Overview"
                  ? new Intl.DateTimeFormat("en-NG", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                    }).format(new Date())
                  : "Your property desk"}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-[-0.04em] text-[#213d35] sm:text-[38px]">
                {view === "Overview" ? "Good morning, Ada." : view}
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#74827a]">
                {view === "Overview" && "A steady view of every conversation and the next step to take."}
                {view === "Inquiries" && "Keep buyer details, property interests and deal stages together."}
                {view === "Follow-ups" && "A simple queue of the conversations that need your attention."}
                {view === "Message drafts" && "Write a personal next message, then send it yourself when ready."}
                {view === "Reports" && "See the shape of your pipeline and take your data with you."}
              </p>
            </div>
            {view === "Overview" && (
              <button type="button" onClick={() => setView("Inquiries")} className="inline-flex items-center gap-2 self-start text-xs font-bold text-[#42685a] hover:text-[#244d45] sm:self-auto">
                Open inquiry list <ArrowRight className="size-4" />
              </button>
            )}
          </div>

          {view === "Overview" && (
            <>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Active inquiries" value={activeLeads.length} note="Across all open stages" icon={UsersRound} />
                <MetricCard title="Follow-ups due" value={dueLeads.length} note="Today or earlier" icon={CalendarDays} />
                <MetricCard title="Property viewings" value={viewingLeads} note="Currently being arranged" icon={Home} />
                <MetricCard title="Deals won" value={wonLeads} note="In this workspace" icon={CheckCheck} />
              </div>
              <div className="mt-5 grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
                <section className="rounded-[22px] border border-[#e7eae4] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-[#29463c]">Recent inquiries</h2>
                      <p className="mt-1 text-xs text-[#88938c]">A sample view of your active conversations</p>
                    </div>
                    <button type="button" onClick={() => setView("Inquiries")} className="text-xs font-bold text-[#537466] hover:text-[#244d45]">See all</button>
                  </div>
                  <div className="mt-5 space-y-1">
                    {leads.slice(0, 4).map((lead) => (
                      <LeadRow key={lead.id} lead={lead} onDraft={makeDraft} onStageChange={updateStage} onFollowUpChange={updateFollowUp} />
                    ))}
                    {leads.length === 0 && <EmptyState onAdd={openAddLead} />}
                  </div>
                </section>
                <section className="rounded-[22px] bg-[#244d45] p-5 text-white sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#d9c48e]">Keep the rhythm</p>
                      <h2 className="mt-2 font-serif text-xl font-semibold">Due for a follow-up</h2>
                    </div>
                    <span className="flex size-10 items-center justify-center rounded-2xl bg-white/10 text-[#e7d49e]"><CalendarDays className="size-5" /></span>
                  </div>
                  <div className="mt-5 space-y-2">
                    {dueLeads.slice(0, 3).map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold">{lead.name}</p>
                          <p className="mt-1 truncate text-[10px] text-white/60">{lead.property}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#dfc78e]/15 px-2 py-1 text-[9px] font-bold text-[#f0daa0]">{formatDueDate(lead.followUp)}</span>
                      </div>
                    ))}
                    {dueLeads.length === 0 && <p className="rounded-xl bg-white/5 p-4 text-xs leading-5 text-white/70">Nothing overdue. Add a follow-up date to keep a conversation on your radar.</p>}
                  </div>
                  <button type="button" onClick={() => setView("Follow-ups")} className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#eedba9] hover:text-white">View follow-ups <ArrowRight className="size-3.5" /></button>
                </section>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <QuickAction icon={Plus} title="Add an inquiry" body="Capture a buyer and their property interest." onClick={openAddLead} />
                <QuickAction icon={MessageCircle} title="Draft a follow-up" body="Prepare a WhatsApp message to send yourself." onClick={() => leads[0] ? makeDraft(leads[0]) : openAddLead()} />
                <QuickAction icon={Settings2} title="Export your list" body="Download a CSV copy of your inquiry data." onClick={exportLeads} />
              </div>
            </>
          )}

          {view === "Inquiries" && (
            <section className="overflow-hidden rounded-[22px] border border-[#e7eae4] bg-white">
              <div className="flex flex-col gap-3 border-b border-[#eef0eb] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <label className="flex h-10 max-w-md items-center gap-2 rounded-xl border border-[#e7eae4] bg-[#fbfbf8] px-3">
                  <Search className="size-4 text-[#89958e]" />
                  <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search buyers, places, properties..." className="w-full bg-transparent text-xs outline-none placeholder:text-[#a3ada6]" />
                </label>
                <select value={stageFilter} onChange={(event) => setStageFilter(event.target.value as LeadStage | "All")} className="h-10 rounded-xl border border-[#e7eae4] bg-white px-3 text-xs font-semibold text-[#61736a] outline-none">
                  <option value="All">All stages</option>
                  {leadStages.map((stage) => <option key={stage}>{stage}</option>)}
                </select>
              </div>
              <div className="hidden grid-cols-[1.25fr_1.5fr_0.8fr_0.75fr_1fr] gap-4 border-b border-[#eef0eb] bg-[#fafbf8] px-5 py-3 text-[9px] font-bold uppercase tracking-[0.13em] text-[#98a29b] md:grid">
                <span>Buyer</span><span>Property interest</span><span>Budget</span><span>Next step</span><span>Stage</span>
              </div>
              <div className="divide-y divide-[#f0f1ee] px-4 sm:px-5">
                {filteredLeads.map((lead) => <LeadRow key={lead.id} lead={lead} onDraft={makeDraft} onStageChange={updateStage} onFollowUpChange={updateFollowUp} detailed />)}
                {filteredLeads.length === 0 && <div className="py-12 text-center"><p className="text-sm font-bold text-[#435a50]">No inquiries match that view.</p><button type="button" onClick={() => { setSearch(""); setStageFilter("All"); }} className="mt-2 text-xs font-semibold text-[#718078] underline">Clear filters</button></div>}
              </div>
            </section>
          )}

          {view === "Follow-ups" && (
            <section className="rounded-[22px] border border-[#e7eae4] bg-white p-5 sm:p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-2xl bg-[#f4eddd] text-[#987746]"><CalendarDays className="size-5" /></span>
                <div><h2 className="font-serif text-xl font-semibold text-[#29463c]">Your next conversations</h2><p className="mt-1 text-xs text-[#88938c]">Dates are shown in your local timezone.</p></div>
              </div>
              <div className="space-y-2">
                {[...leads].filter((lead) => lead.followUp && lead.stage !== "Won" && lead.stage !== "Lost").sort((a, b) => a.followUp.localeCompare(b.followUp)).map((lead) => (
                  <div key={lead.id} className="flex flex-col gap-3 rounded-2xl border border-[#edf0eb] p-4 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className={`rounded-lg px-2.5 py-2 text-center text-[10px] font-bold ${lead.followUp <= today ? "bg-[#f7ecda] text-[#8b6734]" : "bg-[#edf2ed] text-[#54715c]"}`}>{formatDueDate(lead.followUp)}</span>
                      <div className="min-w-0"><p className="truncate text-sm font-bold text-[#354c42]">{lead.name}</p><p className="mt-1 truncate text-xs text-[#839087]">{lead.property} · {lead.location}</p></div>
                    </div>
                    <div className="flex gap-2 sm:ml-auto">
                      <button type="button" onClick={() => makeDraft(lead)} className="inline-flex h-9 items-center gap-2 rounded-full border border-[#e3e8e1] px-3 text-[11px] font-bold text-[#597067] hover:bg-[#f6f8f4]"><MessageCircle className="size-3.5" /> Draft</button>
                      <button type="button" onClick={() => completeFollowUp(lead.id)} className="inline-flex h-9 items-center gap-2 rounded-full bg-[#e7f0e7] px-3 text-[11px] font-bold text-[#4f7154] hover:bg-[#d9e8d9]"><Check className="size-3.5" /> Done</button>
                    </div>
                  </div>
                ))}
                {leads.filter((lead) => lead.followUp && lead.stage !== "Won" && lead.stage !== "Lost").length === 0 && <p className="rounded-xl bg-[#f7f8f5] p-5 text-sm text-[#7a8980]">No follow-ups scheduled. Set one while adding an inquiry.</p>}
              </div>
            </section>
          )}

          {view === "Message drafts" && (
            <div className="grid gap-5 xl:grid-cols-[0.75fr_1.25fr]">
              <section className="rounded-[22px] border border-[#e7eae4] bg-white p-5 sm:p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#a17d47]">Choose a conversation</p>
                <div className="mt-4 space-y-2">
                  {leads.map((lead) => (
                    <button key={lead.id} type="button" onClick={() => makeDraft(lead)} className={`w-full rounded-2xl border p-3 text-left transition-colors ${selectedLead?.id === lead.id ? "border-[#b8c9bc] bg-[#f2f6f1]" : "border-[#edf0eb] hover:bg-[#fafbf8]"}`}>
                      <span className="block text-xs font-bold text-[#3c5349]">{lead.name}</span>
                      <span className="mt-1 block truncate text-[10px] text-[#829087]">{lead.property}</span>
                    </button>
                  ))}
                </div>
              </section>
              <section className="rounded-[22px] border border-[#e7eae4] bg-white p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#a17d47]">Personal draft · review before sending</p><h2 className="mt-2 font-serif text-xl font-semibold text-[#29463c]">{selectedLead?.name ?? "Select an inquiry"}</h2><p className="mt-1 text-xs text-[#839087]">{selectedLead?.property ?? "Choose a buyer to start a draft"}</p></div>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#edf2ed] text-[#587861]"><Sparkles className="size-5" /></span>
                </div>
                <label htmlFor="message-draft" className="mt-6 block text-xs font-bold text-[#627269]">Message</label>
                <textarea id="message-draft" value={messageDraft} onChange={(event) => setMessageDraft(event.target.value)} placeholder={selectedLead ? "Write a personal follow-up..." : "Select an inquiry first."} className="mt-2 min-h-44 w-full resize-y rounded-2xl border border-[#e7eae4] bg-[#fbfbf8] p-4 text-sm leading-6 text-[#43584e] outline-none focus:border-[#9db3a2]" />
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" onClick={copyDraft} disabled={!messageDraft} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#244d45] px-4 text-xs font-bold text-white hover:bg-[#183d36] disabled:opacity-40"><Clipboard className="size-4" /> Copy draft</button>
                  {selectedLead?.phone && <a href={whatsappUrl(selectedLead.phone, messageDraft)} target="_blank" rel="noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e1e8e1] px-4 text-xs font-bold text-[#587064] hover:bg-[#f6f8f4]"><MessageCircle className="size-4" /> Open WhatsApp</a>}
                  {selectedLead?.email && <a href={`mailto:${selectedLead.email}?subject=${encodeURIComponent(`Following up on ${selectedLead.property}`)}&body=${encodeURIComponent(messageDraft)}`} className="inline-flex h-10 items-center gap-2 rounded-full border border-[#e1e8e1] px-4 text-xs font-bold text-[#587064] hover:bg-[#f6f8f4]"><Mail className="size-4" /> Open email</a>}
                </div>
                <p className="mt-4 text-[10px] leading-5 text-[#89958d]">NaijaNest prepares the text only. Sending happens in your chosen app after you review it.</p>
              </section>
            </div>
          )}

          {view === "Reports" && (
            <div className="grid gap-5 xl:grid-cols-[1fr_0.85fr]">
              <section className="rounded-[22px] border border-[#e7eae4] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div><h2 className="font-serif text-xl font-semibold text-[#29463c]">Pipeline at a glance</h2><p className="mt-1 text-xs text-[#88938c]">Inquiries by their current stage</p></div>
                  <button type="button" onClick={exportLeads} className="inline-flex h-9 items-center gap-2 rounded-full border border-[#e2e7e1] px-3 text-[11px] font-bold text-[#50665c] hover:bg-[#f4f6f2]"><ArrowDownToLine className="size-3.5" /> CSV</button>
                </div>
                <div className="mt-6 space-y-4">
                  {leadStages.map((stage) => {
                    const count = leads.filter((lead) => lead.stage === stage).length;
                    const width = leads.length ? `${Math.max((count / leads.length) * 100, count ? 8 : 0)}%` : "0%";
                    return <div key={stage}><div className="mb-2 flex justify-between text-xs"><span className="font-semibold text-[#5b6d64]">{stage}</span><span className="text-[#88958d]">{count}</span></div><div className="h-2 overflow-hidden rounded-full bg-[#f0f2ee]"><div style={{ width }} className="h-full rounded-full bg-[#66836e] transition-all" /></div></div>;
                  })}
                </div>
              </section>
              <section className="rounded-[22px] bg-[#e9eee7] p-5 sm:p-6">
                <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#a17d47]">Take your data with you</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-[#29463c]">Your records belong to you.</h2>
                <p className="mt-3 text-sm leading-6 text-[#718078]">Download your inquiries as a CSV anytime. In this free demo, data is stored only in this browser—there are no paid connectors or API keys behind these tools.</p>
                <button type="button" onClick={exportLeads} className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-[#244d45] px-4 text-xs font-bold text-white hover:bg-[#183d36]"><ArrowDownToLine className="size-4" /> Export inquiry data</button>
              </section>
            </div>
          )}

          <p className="mt-8 flex items-start gap-2 text-[10px] leading-5 text-[#99a39b]"><CircleHelp className="mt-0.5 size-3.5 shrink-0" /> Demo data is saved in this browser only. Use your own device, keep sensitive details private, and export a copy before clearing site data.</p>
        </main>
      </div>

      {showAddLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#17241f]/45 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowAddLead(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="add-inquiry-title" className="my-auto w-full max-w-[620px] rounded-[26px] bg-[#fbfbf8] p-5 shadow-[0_30px_90px_#14231c40] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#a17d47]">New buyer conversation</p><h2 id="add-inquiry-title" className="mt-2 font-serif text-2xl font-semibold text-[#29463c]">Add an inquiry</h2></div>
              <button type="button" onClick={() => setShowAddLead(false)} aria-label="Close dialog" className="flex size-9 items-center justify-center rounded-full text-[#738078] hover:bg-[#eff2ed]"><X className="size-4" /></button>
            </div>
            <form onSubmit={createLead} className="mt-6 grid gap-4 sm:grid-cols-2">
              <FormField label="Buyer name" required><input required value={draftLead.name} onChange={(event) => setDraftLead({ ...draftLead, name: event.target.value })} placeholder="e.g. Amina Bello" /></FormField>
              <FormField label="Phone / WhatsApp"><input type="tel" value={draftLead.phone} onChange={(event) => setDraftLead({ ...draftLead, phone: event.target.value })} placeholder="+234 800 000 0000" /></FormField>
              <FormField label="Email"><input type="email" value={draftLead.email} onChange={(event) => setDraftLead({ ...draftLead, email: event.target.value })} placeholder="buyer@example.com" /></FormField>
              <FormField label="Budget"><input value={draftLead.budget} onChange={(event) => setDraftLead({ ...draftLead, budget: event.target.value })} placeholder="e.g. ₦85M" /></FormField>
              <FormField label="Property interest" required><input required value={draftLead.property} onChange={(event) => setDraftLead({ ...draftLead, property: event.target.value })} placeholder="e.g. 2-bed apartment" /></FormField>
              <FormField label="Location"><input value={draftLead.location} onChange={(event) => setDraftLead({ ...draftLead, location: event.target.value })} placeholder="e.g. Yaba, Lagos" /></FormField>
              <FormField label="Lead source"><select value={draftLead.source} onChange={(event) => setDraftLead({ ...draftLead, source: event.target.value })}><option>WhatsApp</option><option>Instagram</option><option>Website</option><option>Referral</option><option>Property portal</option><option>Other</option></select></FormField>
              <FormField label="Next follow-up"><input type="date" value={draftLead.followUp} onChange={(event) => setDraftLead({ ...draftLead, followUp: event.target.value })} /></FormField>
              <div className="flex justify-end gap-2 pt-2 sm:col-span-2">
                <button type="button" onClick={() => setShowAddLead(false)} className="h-10 rounded-full px-4 text-xs font-bold text-[#718078] hover:bg-[#eff2ed]">Cancel</button>
                <button type="submit" className="inline-flex h-10 items-center gap-2 rounded-full bg-[#244d45] px-5 text-xs font-bold text-white hover:bg-[#183d36]">Save inquiry <ArrowRight className="size-3.5" /></button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function MetricCard({ title, value, note, icon: Icon }: { title: string; value: number; note: string; icon: typeof UsersRound }) {
  return <article className="rounded-[20px] border border-[#e7eae4] bg-white p-5"><div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#7e8b83]">{title}</span><Icon className="size-4 text-[#819783]" strokeWidth={1.8} /></div><p className="mt-4 font-serif text-3xl font-semibold tracking-tight text-[#29463c]">{value}</p><p className="mt-1 text-[10px] text-[#9aa39c]">{note}</p></article>;
}

function LeadRow({ lead, onDraft, onStageChange, onFollowUpChange, detailed = false }: { lead: PropertyLead; onDraft: (lead: PropertyLead) => void; onStageChange: (id: string, stage: LeadStage) => void; onFollowUpChange: (id: string, date: string) => void; detailed?: boolean }) {
  return (
    <article className={`grid gap-3 py-3 md:items-center ${detailed ? "md:grid-cols-[1.25fr_1.5fr_0.8fr_0.75fr_1fr]" : "md:grid-cols-[1.25fr_1.3fr_0.7fr_auto]"}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#edf2ed] text-[10px] font-bold text-[#557262]">{lead.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
        <div className="min-w-0"><p className="truncate text-xs font-bold text-[#3a5147]">{lead.name}</p><p className="mt-1 truncate text-[10px] text-[#91a097]">{lead.source} · {lead.location}</p></div>
      </div>
      <div className="min-w-0"><p className="truncate text-xs font-semibold text-[#5b6d64]">{lead.property}</p><p className="mt-1 text-[10px] text-[#91a097]">{lead.email || lead.phone || "No contact details"}</p></div>
      {detailed && <p className="text-xs font-semibold text-[#65776e]">{lead.budget || "Not set"}</p>}
      <label className="flex items-center gap-1.5 text-[10px] text-[#849188]" title="Set or change follow-up date"><CalendarDays className="size-3.5 shrink-0" /><input aria-label={`Follow-up date for ${lead.name}`} type="date" value={lead.followUp} onChange={(event) => onFollowUpChange(lead.id, event.target.value)} className="min-w-0 max-w-[125px] bg-transparent text-[10px] outline-none" /></label>
      <div className={`flex items-center justify-between gap-2 ${!detailed ? "md:justify-end" : ""}`}>
        <select aria-label={`Stage for ${lead.name}`} value={lead.stage} onChange={(event) => onStageChange(lead.id, event.target.value as LeadStage)} className={`max-w-[116px] rounded-full border-0 px-2.5 py-1.5 text-[9px] font-bold outline-none ${stageStyles[lead.stage]}`}>{leadStages.map((stage) => <option key={stage}>{stage}</option>)}</select>
        <button type="button" onClick={() => onDraft(lead)} className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[10px] font-bold text-[#6a8174] hover:bg-[#edf2ed]"><MessageCircle className="size-3.5" /><span className="md:hidden">Draft</span></button>
      </div>
    </article>
  );
}

function QuickAction({ icon: Icon, title, body, onClick }: { icon: typeof Plus; title: string; body: string; onClick: () => void }) {
  return <button type="button" onClick={onClick} className="flex items-start gap-3 rounded-[18px] border border-[#e7eae4] bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#cbd7cb] hover:shadow-[0_12px_30px_#263c2d0b]"><span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#edf2ed] text-[#5a7662]"><Icon className="size-4" /></span><span><span className="block text-xs font-bold text-[#40574b]">{title}</span><span className="mt-1 block text-[10px] leading-4 text-[#859188]">{body}</span></span></button>;
}

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return <div className="py-9 text-center"><p className="text-sm font-bold text-[#435a50]">Your workspace is ready.</p><p className="mt-1 text-xs text-[#89958d]">Add your first inquiry to get started.</p><button type="button" onClick={onAdd} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#537466]"><Plus className="size-3.5" /> Add inquiry</button></div>;
}

function FormField({ label, required, children }: { label: string; required?: boolean; children: ReactElement<{ className?: string }> }) {
  return <label className="space-y-1.5"><span className="block text-[11px] font-bold text-[#63736a]">{label}{required && <span className="text-[#a17d47]"> *</span>}</span>{cloneElement(children, { className: "h-10 w-full rounded-xl border border-[#e3e8e1] bg-white px-3 text-xs text-[#43584e] outline-none placeholder:text-[#a3ada6] focus:border-[#9db3a2]" })}</label>;
}
