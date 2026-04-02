import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { Loader2, LogOut, RefreshCw, Save, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { FormSubmission, backendInterface } from "./backend";
import { useActor } from "./hooks/useActor";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import {
  type ContentKey,
  type ContentMap,
  DEFAULT_CONTENT,
} from "./siteContent";

// ─── Design tokens (matching App.tsx) ────────────────────────────────────────

const PURPLE = "oklch(0.63 0.23 300)";
const BG_DARK = "oklch(0.10 0.012 240)";
const CARD_BG = "oklch(0.14 0.018 235)";
const CARD_BORDER = "oklch(0.22 0.018 235)";
const TEXT_PRIMARY = "oklch(0.96 0.006 240)";
const TEXT_MUTED = "oklch(0.72 0.018 240)";
const TEXT_SUBTLE = "oklch(0.55 0.02 240)";
const BTN_TEXT = "oklch(0.98 0.005 300)";

// ─── Copy Editor sections config ─────────────────────────────────────────────

interface FieldDef {
  key: ContentKey;
  label: string;
  multiline?: boolean;
}

interface SectionDef {
  title: string;
  fields: FieldDef[];
}

const COPY_SECTIONS: SectionDef[] = [
  {
    title: "Hero",
    fields: [
      { key: "hero.eyebrow", label: "Eyebrow Label" },
      { key: "hero.headline1", label: "Headline Line 1" },
      { key: "hero.headline2", label: "Headline Line 2 (Purple)" },
      { key: "hero.headline3", label: "Headline Line 3" },
      { key: "hero.subheading", label: "Subheading" },
      { key: "hero.body", label: "Body Paragraph", multiline: true },
      { key: "hero.cta", label: "CTA Button Text" },
    ],
  },
  {
    title: "Services",
    fields: [
      { key: "services.eyebrow", label: "Section Eyebrow" },
      { key: "services.title", label: "Section Title" },
      { key: "services.card1.title", label: "Card 1 Title" },
      {
        key: "services.card1.description",
        label: "Card 1 Description",
        multiline: true,
      },
      { key: "services.card2.title", label: "Card 2 Title" },
      {
        key: "services.card2.description",
        label: "Card 2 Description",
        multiline: true,
      },
      { key: "services.card3.title", label: "Card 3 Title" },
      {
        key: "services.card3.description",
        label: "Card 3 Description",
        multiline: true,
      },
      { key: "services.card4.title", label: "Card 4 Title" },
      {
        key: "services.card4.description",
        label: "Card 4 Description",
        multiline: true,
      },
    ],
  },
  {
    title: "About",
    fields: [
      { key: "about.eyebrow", label: "Section Eyebrow" },
      { key: "about.headline", label: "Headline" },
      { key: "about.body1", label: "Body Paragraph 1", multiline: true },
      { key: "about.body2", label: "Body Paragraph 2", multiline: true },
      { key: "about.stat1.value", label: "Stat 1 Value" },
      { key: "about.stat1.label", label: "Stat 1 Label" },
      { key: "about.stat2.value", label: "Stat 2 Value" },
      { key: "about.stat2.label", label: "Stat 2 Label" },
      { key: "about.stat3.value", label: "Stat 3 Value" },
      { key: "about.stat3.label", label: "Stat 3 Label" },
      { key: "about.stat4.value", label: "Stat 4 Value" },
      { key: "about.stat4.label", label: "Stat 4 Label" },
    ],
  },
  {
    title: "Contact",
    fields: [
      { key: "contact.eyebrow", label: "Section Eyebrow" },
      { key: "contact.title", label: "Section Title" },
      { key: "contact.subtitle", label: "Subtitle" },
      { key: "contact.success.title", label: "Success State Title" },
      {
        key: "contact.success.body",
        label: "Success State Body",
        multiline: true,
      },
    ],
  },
  {
    title: "Footer",
    fields: [{ key: "footer.tagline", label: "Tagline" }],
  },
];

// ─── Copy Editor component ────────────────────────────────────────────────────

function CopyEditor({ actor }: { actor: backendInterface }) {
  const [localContent, setLocalContent] = useState<ContentMap>({
    ...DEFAULT_CONTENT,
  });
  const [dirtyKeys, setDirtyKeys] = useState<Set<ContentKey>>(new Set());
  const [isFetchingContent, setIsFetchingContent] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setIsFetchingContent(true);
    actor
      .getSiteContent()
      .then((entries) => {
        const overrides = Object.fromEntries(entries) as Partial<ContentMap>;
        setLocalContent((prev) => ({ ...prev, ...overrides }));
      })
      .catch(() => {
        /* use defaults */
      })
      .finally(() => setIsFetchingContent(false));
  }, [actor]);

  const handleChange = (key: ContentKey, value: string) => {
    setLocalContent((prev) => ({ ...prev, [key]: value }));
    setDirtyKeys((prev) => new Set(prev).add(key));
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    try {
      const entries: Array<[string, string]> = (
        Object.keys(localContent) as ContentKey[]
      ).map((k) => [k, localContent[k]]);
      await actor.setSiteContentBatch(entries);
      setDirtyKeys(new Set());
      toast.success("Copy saved — refresh the public site to see changes.");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save copy. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isFetchingContent) {
    return (
      <div
        className="flex items-center justify-center py-20"
        data-ocid="copy.loading_state"
      >
        <Loader2 size={28} className="animate-spin" style={{ color: PURPLE }} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Save bar */}
      <div
        className="sticky top-[65px] z-10 flex items-center justify-between rounded-xl px-5 py-3.5"
        style={{
          background: CARD_BG,
          border: `1px solid ${CARD_BORDER}`,
          backdropFilter: "blur(8px)",
        }}
      >
        <div>
          <p className="text-sm font-semibold" style={{ color: TEXT_PRIMARY }}>
            Copy Editor
          </p>
          <p className="text-xs mt-0.5" style={{ color: TEXT_MUTED }}>
            {dirtyKeys.size > 0
              ? `${dirtyKeys.size} unsaved change${dirtyKeys.size !== 1 ? "s" : ""}`
              : "All changes saved"}
          </p>
        </div>
        <Button
          onClick={handleSaveAll}
          disabled={isSaving || dirtyKeys.size === 0}
          className="h-9 gap-2 text-xs rounded-full px-5 font-bold uppercase tracking-widest transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
          style={{
            background:
              dirtyKeys.size === 0 ? "oklch(0.63 0.23 300 / 0.3)" : PURPLE,
            color: BTN_TEXT,
            border: "none",
            boxShadow:
              dirtyKeys.size === 0
                ? "none"
                : "0 0 20px oklch(0.63 0.23 300 / 0.3)",
          }}
          data-ocid="copy.save_button"
        >
          {isSaving ? (
            <>
              <Loader2 size={13} className="animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save size={13} />
              Save All Changes
            </>
          )}
        </Button>
      </div>

      {/* Section groups */}
      {COPY_SECTIONS.map((section) => (
        <div
          key={section.title}
          className="rounded-xl overflow-hidden"
          style={{ background: CARD_BG, border: `1px solid ${CARD_BORDER}` }}
          data-ocid={`copy.${section.title.toLowerCase()}.panel`}
        >
          {/* Section header */}
          <div
            className="px-6 py-4"
            style={{ borderBottom: `1px solid ${CARD_BORDER}` }}
          >
            <h3
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: PURPLE }}
            >
              {section.title}
            </h3>
          </div>

          {/* Fields */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {section.fields.map((field) => {
              const isDirty = dirtyKeys.has(field.key);
              return (
                <div
                  key={field.key}
                  className={field.multiline ? "md:col-span-2" : ""}
                >
                  <label
                    className="block text-xs font-semibold uppercase tracking-widest mb-1.5 flex items-center gap-2"
                    style={{ color: TEXT_MUTED }}
                    htmlFor={`copy-field-${field.key}`}
                  >
                    {field.label}
                    {isDirty && (
                      <span
                        className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: PURPLE }}
                        title="Unsaved change"
                      />
                    )}
                  </label>
                  {field.multiline ? (
                    <textarea
                      id={`copy-field-${field.key}`}
                      value={localContent[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200 resize-y"
                      style={{
                        background: BG_DARK,
                        border: `1px solid ${isDirty ? PURPLE : CARD_BORDER}`,
                        color: TEXT_PRIMARY,
                        minHeight: "80px",
                      }}
                      data-ocid={`copy.${field.key.replace(/\./g, "_")}.textarea`}
                    />
                  ) : (
                    <input
                      id={`copy-field-${field.key}`}
                      type="text"
                      value={localContent[field.key]}
                      onChange={(e) => handleChange(field.key, e.target.value)}
                      className="w-full px-4 py-3 rounded-lg text-sm outline-none transition-all duration-200"
                      style={{
                        background: BG_DARK,
                        border: `1px solid ${isDirty ? PURPLE : CARD_BORDER}`,
                        color: TEXT_PRIMARY,
                      }}
                      data-ocid={`copy.${field.key.replace(/\./g, "_")}.input`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Admin Login Page ─────────────────────────────────────────────────────────

function AdminLoginPage() {
  const { login, isLoggingIn, isInitializing } = useInternetIdentity();
  const isLoading = isLoggingIn || isInitializing;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{
        background: `radial-gradient(ellipse 80% 60% at 50% -20%, oklch(0.63 0.23 300 / 0.1) 0%, transparent 70%), ${BG_DARK}`,
      }}
      data-ocid="admin.modal"
    >
      {/* Subtle grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.63 0.23 300 / 0.04) 1px, transparent 1px), linear-gradient(90deg, oklch(0.63 0.23 300 / 0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-md rounded-2xl p-10 flex flex-col items-center"
        style={{
          background: CARD_BG,
          border: `1px solid ${CARD_BORDER}`,
          boxShadow: "0 0 60px oklch(0.63 0.23 300 / 0.08)",
        }}
      >
        {/* Purple glow accent top */}
        <div
          className="absolute -top-px left-1/2 -translate-x-1/2 w-48 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, oklch(0.63 0.23 300 / 0.6), transparent)",
          }}
        />

        {/* Logo */}
        <img
          src="/assets/the_swop_logo_-_dark_mode_-_transparent_1-019d4f9a-5156-7181-8020-b7de53c8f30b.png"
          alt="The Swop"
          className="h-12 w-auto object-contain mb-8"
        />

        {/* Title */}
        <div className="text-center mb-8">
          <h1
            className="text-2xl font-bold tracking-tight mb-2"
            style={{ color: TEXT_PRIMARY }}
          >
            Admin Portal
          </h1>
          <p className="text-sm" style={{ color: TEXT_MUTED }}>
            Sign in with Internet Identity to access the admin dashboard.
          </p>
        </div>

        {/* Sign in button */}
        <Button
          onClick={login}
          disabled={isLoading}
          className="w-full h-12 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
          style={{
            background: isLoading ? "oklch(0.63 0.23 300 / 0.7)" : PURPLE,
            color: BTN_TEXT,
            boxShadow: isLoading
              ? "none"
              : "0 0 30px oklch(0.63 0.23 300 / 0.35)",
            border: "none",
          }}
          data-ocid="admin.sign_in.button"
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="mr-2 animate-spin" />
              Connecting...
            </>
          ) : (
            "Sign in with Internet Identity"
          )}
        </Button>

        {/* Subtle security note */}
        <p className="mt-6 text-xs text-center" style={{ color: TEXT_SUBTLE }}>
          Restricted area — authorized administrators only.
        </p>
      </motion.div>
    </div>
  );
}

// ─── Table Skeleton ───────────────────────────────────────────────────────────

function SubmissionsSkeleton() {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <TableRow key={i} style={{ borderColor: CARD_BORDER }}>
          <TableCell>
            <Skeleton
              className="h-4 w-32"
              style={{ background: "oklch(0.20 0.018 235)" }}
            />
          </TableCell>
          <TableCell>
            <Skeleton
              className="h-4 w-48"
              style={{ background: "oklch(0.20 0.018 235)" }}
            />
          </TableCell>
          <TableCell>
            <Skeleton
              className="h-4 w-64"
              style={{ background: "oklch(0.20 0.018 235)" }}
            />
          </TableCell>
        </TableRow>
      ))}
    </>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────

function AdminDashboard() {
  const { clear } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();

  const {
    data: submissions,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery<FormSubmission[]>({
    queryKey: ["admin", "submissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSubmissions();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 60_000,
  });

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: BG_DARK }}
      data-ocid="admin.panel"
    >
      {/* Header */}
      <header
        className="sticky top-0 z-10 px-6 py-4 flex items-center justify-between"
        style={{
          background: "oklch(0.10 0.012 240 / 0.95)",
          backdropFilter: "blur(12px)",
          borderBottom: `1px solid ${CARD_BORDER}`,
        }}
      >
        <div className="flex items-center gap-4">
          <img
            src="/assets/the_swop_logo_-_dark_mode_-_transparent_1-019d4f9a-5156-7181-8020-b7de53c8f30b.png"
            alt="The Swop"
            className="h-8 w-auto object-contain"
          />
          <div
            className="h-5 w-px hidden sm:block"
            style={{ background: CARD_BORDER }}
          />
          <h1
            className="hidden sm:block text-sm font-semibold uppercase tracking-widest"
            style={{ color: PURPLE }}
          >
            Admin Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => refetch()}
            disabled={isFetching}
            size="sm"
            variant="ghost"
            className="h-8 gap-2 text-xs"
            style={{ color: TEXT_MUTED }}
            data-ocid="admin.refresh.button"
          >
            <RefreshCw size={13} className={isFetching ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>

          <Button
            onClick={clear}
            size="sm"
            className="h-8 gap-2 text-xs rounded-full px-4"
            style={{
              background: "oklch(0.63 0.23 300 / 0.12)",
              color: PURPLE,
              border: "1px solid oklch(0.63 0.23 300 / 0.25)",
            }}
            data-ocid="admin.sign_out.button"
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 px-4 sm:px-6 py-8 max-w-6xl mx-auto w-full">
        {/* Stats summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 rounded-xl p-5 flex items-center gap-4"
          style={{
            background: CARD_BG,
            border: `1px solid ${CARD_BORDER}`,
          }}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: "oklch(0.63 0.23 300 / 0.12)",
              color: PURPLE,
            }}
          >
            <Users size={20} />
          </div>
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: TEXT_MUTED }}
            >
              Total Submissions
            </p>
            <p
              className="text-2xl font-bold mt-0.5"
              style={{ color: TEXT_PRIMARY }}
            >
              {isLoading ? "—" : (submissions?.length ?? 0)}
            </p>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <Tabs defaultValue="submissions">
            <TabsList
              className="mb-6 rounded-xl p-1"
              style={{
                background: CARD_BG,
                border: `1px solid ${CARD_BORDER}`,
              }}
            >
              <TabsTrigger
                value="submissions"
                className="rounded-lg text-xs font-bold uppercase tracking-widest data-[state=active]:text-brand-btn-text"
                style={{ color: TEXT_MUTED }}
                data-ocid="admin.submissions.tab"
              >
                Submissions
              </TabsTrigger>
              <TabsTrigger
                value="copy"
                className="rounded-lg text-xs font-bold uppercase tracking-widest data-[state=active]:text-brand-btn-text"
                style={{ color: TEXT_MUTED }}
                data-ocid="admin.copy.tab"
              >
                Copy Editor
              </TabsTrigger>
            </TabsList>

            {/* Submissions tab */}
            <TabsContent value="submissions">
              <div
                className="rounded-xl overflow-hidden"
                style={{
                  background: CARD_BG,
                  border: `1px solid ${CARD_BORDER}`,
                }}
              >
                {/* Table header row */}
                <div
                  className="px-6 py-4 flex items-center justify-between"
                  style={{ borderBottom: `1px solid ${CARD_BORDER}` }}
                >
                  <h2
                    className="text-sm font-bold uppercase tracking-widest"
                    style={{ color: TEXT_PRIMARY }}
                  >
                    Contact Form Submissions
                  </h2>
                  {isFetching && !isLoading && (
                    <div
                      className="flex items-center gap-1.5"
                      style={{ color: PURPLE }}
                    >
                      <Loader2 size={13} className="animate-spin" />
                      <span className="text-xs">Refreshing…</span>
                    </div>
                  )}
                </div>

                {/* Error state */}
                {isError && (
                  <div
                    className="px-6 py-10 text-center"
                    data-ocid="admin.submissions.error_state"
                  >
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ color: "oklch(0.704 0.191 22.216)" }}
                    >
                      Failed to load submissions
                    </p>
                    <p className="text-xs" style={{ color: TEXT_SUBTLE }}>
                      Make sure you are authenticated as the admin principal.
                    </p>
                    <Button
                      onClick={() => refetch()}
                      size="sm"
                      className="mt-4"
                      style={{
                        background: PURPLE,
                        color: BTN_TEXT,
                        border: "none",
                      }}
                      data-ocid="admin.retry.button"
                    >
                      Try again
                    </Button>
                  </div>
                )}

                {/* Loading state */}
                {isLoading && !isError && (
                  <div data-ocid="admin.submissions.loading_state">
                    <Table>
                      <TableHeader>
                        <TableRow style={{ borderColor: CARD_BORDER }}>
                          <TableHead style={{ color: TEXT_MUTED }}>
                            Name
                          </TableHead>
                          <TableHead style={{ color: TEXT_MUTED }}>
                            Email
                          </TableHead>
                          <TableHead style={{ color: TEXT_MUTED }}>
                            Message
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <SubmissionsSkeleton />
                      </TableBody>
                    </Table>
                  </div>
                )}

                {/* Empty state */}
                {!isLoading && !isError && submissions?.length === 0 && (
                  <div
                    className="px-6 py-16 text-center"
                    data-ocid="admin.submissions.empty_state"
                  >
                    <div
                      className="mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center"
                      style={{ background: "oklch(0.63 0.23 300 / 0.08)" }}
                    >
                      <Users size={26} style={{ color: TEXT_SUBTLE }} />
                    </div>
                    <p
                      className="text-sm font-medium mb-1"
                      style={{ color: TEXT_MUTED }}
                    >
                      No submissions yet
                    </p>
                    <p className="text-xs" style={{ color: TEXT_SUBTLE }}>
                      Contact form submissions will appear here.
                    </p>
                  </div>
                )}

                {/* Submissions table */}
                {!isLoading &&
                  !isError &&
                  submissions &&
                  submissions.length > 0 && (
                    <div data-ocid="admin.submissions.table">
                      <Table>
                        <TableHeader>
                          <TableRow style={{ borderColor: CARD_BORDER }}>
                            <TableHead
                              className="text-xs font-bold uppercase tracking-widest"
                              style={{ color: TEXT_MUTED }}
                            >
                              Name
                            </TableHead>
                            <TableHead
                              className="text-xs font-bold uppercase tracking-widest"
                              style={{ color: TEXT_MUTED }}
                            >
                              Email
                            </TableHead>
                            <TableHead
                              className="text-xs font-bold uppercase tracking-widest"
                              style={{ color: TEXT_MUTED }}
                            >
                              Message
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {submissions.map((sub, idx) => (
                            <TableRow
                              key={`${sub.email}-${idx}`}
                              className="transition-colors duration-150"
                              style={{ borderColor: CARD_BORDER }}
                              data-ocid={`admin.submissions.item.${idx + 1}`}
                            >
                              <TableCell
                                className="font-medium text-sm py-4"
                                style={{ color: TEXT_PRIMARY }}
                              >
                                {sub.name}
                              </TableCell>
                              <TableCell
                                className="text-sm py-4"
                                style={{ color: TEXT_MUTED }}
                              >
                                <a
                                  href={`mailto:${sub.email}`}
                                  className="hover:underline transition-colors"
                                  style={{ color: PURPLE }}
                                >
                                  {sub.email}
                                </a>
                              </TableCell>
                              <TableCell
                                className="text-sm py-4 max-w-md"
                                style={{ color: TEXT_MUTED }}
                              >
                                <span className="line-clamp-2">
                                  {sub.message}
                                </span>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
              </div>
            </TabsContent>

            {/* Copy Editor tab */}
            <TabsContent value="copy">
              {actor ? (
                <CopyEditor actor={actor} />
              ) : (
                <div
                  className="flex items-center justify-center py-20"
                  data-ocid="copy.loading_state"
                >
                  <Loader2
                    size={28}
                    className="animate-spin"
                    style={{ color: PURPLE }}
                  />
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>

      {/* Footer */}
      <footer
        className="py-6 px-6 text-center"
        style={{ borderTop: `1px solid ${CARD_BORDER}` }}
      >
        <p className="text-xs" style={{ color: TEXT_SUBTLE }}>
          &copy; {new Date().getFullYear()} The Swop. Admin Portal. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

// ─── Admin Root (orchestrator) ────────────────────────────────────────────────

export default function AdminPanel() {
  const { identity, isInitializing } = useInternetIdentity();

  // Waiting for II to initialize (checks stored identity)
  if (isInitializing) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: BG_DARK }}
        data-ocid="admin.loading_state"
      >
        <Loader2 size={32} className="animate-spin" style={{ color: PURPLE }} />
      </div>
    );
  }

  // Not authenticated — show login
  if (!identity) {
    return <AdminLoginPage />;
  }

  // Authenticated — show dashboard
  return <AdminDashboard />;
}
