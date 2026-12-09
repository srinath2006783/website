import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  ChevronRight,
  Clock3,
  Cloud,
  Code2,
  Database,
  GraduationCap,
  Layers3,
  MapPin,
  Menu,
  MonitorCheck,
  MessageCircle,
  Phone,
  Network,
  ShieldCheck,
  UsersRound,
  X,
  Zap,
} from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import officialLogo from "@/assets/rehas-official-logo.png.asset.json";
import ceoPortrait from "@/assets/rehas-ceo-portrait.png.asset.json";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const verticals = [
  {
    title: "Generative & Agentic AI",
    category: "AI & INTELLIGENCE",
    summary: "Build practical fluency in modern AI systems, from language models to coordinated agents.",
    icon: BrainCircuit,
  },
  {
    title: "Cloud, DevOps & SRE",
    category: "PLATFORM ENGINEERING",
    summary: "Strengthen the skills teams need to build, release, and operate resilient cloud platforms.",
    icon: Cloud,
  },
  {
    title: "Full-Stack Engineering",
    category: "SOFTWARE ENGINEERING",
    summary: "Grow confident product engineers across modern back-end and front-end ecosystems.",
    icon: Code2,
  },
  {
    title: "Data Engineering & Analytics",
    category: "DATA & ANALYTICS",
    summary: "Turn data foundations into dependable pipelines, well-tuned queries, and useful insight.",
    icon: Database,
  },
  {
    title: "QA Automation & DevSecOps",
    category: "QUALITY & SECURITY",
    summary: "Make quality and security an everyday part of the engineering delivery lifecycle.",
    icon: ShieldCheck,
  },
  {
    title: "Agile & Engineering Leadership",
    category: "PEOPLE & DELIVERY",
    summary: "Equip emerging leaders to guide teams, communicate clearly, and deliver with confidence.",
    icon: UsersRound,
  },
] as const;

const strengths = [
  {
    title: "Vetted Practitioner SMEs",
    body: "Learn from architects and senior engineers who bring production experience into every cohort.",
    icon: UsersRound,
  },
  {
    title: "Zero-Friction Onboarding",
    body: "GST and Udyam (MSE) registered, with a Chennai base built for straightforward enterprise procurement.",
    icon: BadgeCheck,
  },
  {
    title: "Custom Lab Environments",
    body: "Project-aligned sandboxes let engineers practice against the tools they will use at work.",
    icon: Layers3,
  },
  {
    title: "Hybrid & On-Site Delivery",
    body: "Bring learning to teams in Chennai, Bengaluru, Hyderabad, or into live virtual cohorts.",
    icon: Network,
  },
  {
    title: "Measured Skill Progress",
    body: "Use pre- and post-training diagnostics to understand confidence, capability, and next steps.",
    icon: Activity,
  },
  {
    title: "Role-Adaptive Curricula",
    body: "Map modular syllabi to your account technology stack, learner roles, and delivery milestones.",
    icon: BriefcaseBusiness,
  },
] as const;

const engagementModels = [
  {
    number: "01",
    title: "Fresher onboarding bootcamps",
    body: "Move new graduates from campus to corporate delivery through multi-week cohorts, daily labs, and capstone evaluations.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Lateral upskilling sprints",
    body: "Help experienced engineers transition into cloud, AI, and new account technologies with focused, hands-on learning.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Custom curriculum & assessments",
    body: "Create bespoke learning paths, diagnostic baselines, and competency scorecards for your teams.",
    icon: MonitorCheck,
  },
] as const;

type InquiryState = "idle" | "sending" | "success" | "error";

function LearnMoreLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      className="group inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-action-hover"
      href={href}
    >
      {children}
      <ChevronRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
    </a>
  );
}

function BrandLogo({ lazy = false }: { lazy?: boolean }) {
  return <img src={officialLogo.url} alt="RHS — Rehas Technologies" width={593} height={199} loading={lazy ? "lazy" : "eager"} fetchPriority={lazy ? "auto" : "high"} className="h-8 w-auto object-contain sm:h-9" />;
}

function CohortPreview() {
  const reduceMotion = useReducedMotion() ?? false;
  const [activeCohort, setActiveCohort] = useState<"cloud" | "ai">("cloud");
  const cohort =
    activeCohort === "cloud"
      ? {
          eyebrow: "CLOUD & KUBERNETES COHORT",
          title: "Infrastructure, built by doing.",
          detail: "94% lab completion",
          meta: "Hands-on labs · Practitioner-led",
        }
      : {
          eyebrow: "AGENTIC AI BOOTCAMP",
          title: "Skills shaped around the role.",
          detail: "Role-based SME assessment",
          meta: "LLM engineering · Applied workflows",
        };

  return (
    <motion.div
      className="w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card text-left shadow-[0_24px_70px_-44px_var(--color-foreground)]"
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.16, ease: EASE }}
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <BrandLogo />
          <span className="hidden text-xs font-medium text-muted-foreground sm:inline">Cohort delivery</span>
        </div>
        <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:inline-flex">
          <span className="size-1.5 rounded-full bg-primary" />
          Illustrative dashboard preview
        </span>
      </div>

      <div className="grid gap-8 p-5 sm:p-7 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <div>
          <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Sample cohorts">
            <Button
              type="button"
              role="tab"
              aria-selected={activeCohort === "cloud"}
              variant={activeCohort === "cloud" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 rounded-full px-3 text-xs"
              onClick={() => setActiveCohort("cloud")}
            >
              Cloud & Kubernetes
            </Button>
            <Button
              type="button"
              role="tab"
              aria-selected={activeCohort === "ai"}
              variant={activeCohort === "ai" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 rounded-full px-3 text-xs"
              onClick={() => setActiveCohort("ai")}
            >
              Agentic AI
            </Button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCohort}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
              role="tabpanel"
            >
              <p className="text-xs font-semibold text-primary">{cohort.eyebrow}</p>
              <h2 className="mt-3 max-w-sm text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
                {cohort.title}
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">{cohort.meta}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-col justify-center border-t border-border pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground">
                {activeCohort === "cloud" ? "Lab completion" : "Assessment approach"}
              </p>
              <p className="mt-2 text-xl font-semibold text-foreground">{cohort.detail}</p>
            </div>
            <Activity className="mb-1 size-5 text-primary" aria-hidden="true" />
          </div>
          {activeCohort === "cloud" ? (
            <div
              className="mt-5 h-2 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-label="94% lab completion"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={94}
            >
              <motion.div
                className="h-full w-[94%] rounded-full bg-primary"
                initial={{ scaleX: 0.65, opacity: 0.5 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, ease: EASE }}
                style={{ transformOrigin: "left" }}
              />
            </div>
          ) : (
            <div className="mt-5 flex h-10 items-center gap-2 rounded-xl border border-border px-3 text-xs text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
              Assessment mapped to learner roles
            </div>
          )}
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
            <span>Delivery formats</span>
            <span className="font-medium text-foreground">On-site · Virtual · Hybrid</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function EngagementCard({
  item,
  reduceMotion,
}: {
  item: (typeof engagementModels)[number];
  reduceMotion: boolean;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 82%", "center 46%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.4, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduceMotion ? 1 : 0.98, 1]);
  const Icon = item.icon;

  return (
    <motion.article
      ref={cardRef}
      style={{ opacity, scale }}
      className="flex min-h-[350px] flex-col justify-between rounded-3xl border border-ink-border bg-ink-card p-7 sm:p-9 lg:min-h-[380px]"
    >
      <div className="flex items-start justify-between">
        <span className="text-5xl font-semibold text-ink-muted/60">{item.number}</span>
        <Icon className="mt-2 size-6 text-ink-muted" aria-hidden="true" />
      </div>
      <div className="max-w-xl">
        <h3 className="text-2xl font-semibold leading-tight text-ink-foreground sm:text-3xl">
          {item.title}
        </h3>
        <p className="mt-4 max-w-lg text-base leading-7 text-ink-muted">{item.body}</p>
      </div>
    </motion.article>
  );
}

export function RehasHome() {
  const reduceMotion = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryState, setInquiryState] = useState<InquiryState>("idle");
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 0.72], [0, reduceMotion ? 0 : -28]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduceMotion ? 1 : 0.22]);
  const previewScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.96]);

  async function handleInquirySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setInquiryState("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = (await response.json()) as { success?: boolean };

      if (!response.ok || !result.success) {
        setInquiryState("error");
        return;
      }

      form.reset();
      setInquiryState("success");
    } catch {
      setInquiryState("error");
    }
  }

  function scrollRail(direction: "previous" | "next") {
    railRef.current?.scrollBy({
      left: direction === "next" ? 360 : -360,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }

  const navigation = [
    { href: "#capabilities", label: "Capabilities" },
    { href: "#engagement", label: "Delivery Models" },
    { href: "#why-rehas", label: "Why Rehas" },
    { href: "#about", label: "About" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="fixed inset-x-0 top-0 z-40 h-12 border-b border-border/70 bg-card/90 backdrop-blur-xl">
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          <a className="inline-flex shrink-0 items-center gap-2.5" href="#top" aria-label="Rehas Technologies home">
            <BrandLogo />
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <a
                key={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5">
            <Button
              asChild
              size="sm"
              className="h-8 rounded-full bg-primary px-3 text-[11px] text-primary-foreground shadow-none hover:bg-action-hover sm:px-4 sm:text-xs"
            >
              <a href="#contact">Request Proposal</a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-8 md:hidden"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className="absolute inset-x-3 top-12 z-50 rounded-b-2xl border border-border bg-background p-3 shadow-lg md:hidden"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    className="flex min-h-11 items-center border-b border-border px-2 text-sm text-foreground last:border-0"
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main>
        <section
          id="top"
          ref={heroRef}
          className="relative flex bg-sky-wash min-h-[calc(100svh-3rem)] scroll-mt-12 flex-col items-center px-4 pb-14 pt-28 text-center sm:px-6 sm:pt-32 lg:pt-36"
        >
          <motion.div style={{ y: heroTextY, opacity: heroTextOpacity }} className="flex w-full flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium text-muted-foreground sm:text-sm">
              <span className="size-1.5 rounded-full bg-primary" />
              Enterprise L&amp;D Partner <span aria-hidden="true">·</span> Chennai &amp; Pan-India
            </span>
            <h1 className="mt-7 max-w-5xl text-5xl font-semibold leading-[1.04] text-foreground sm:text-6xl lg:text-7xl">
              Engineering teams, upskilled at velocity.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              Practitioner-led corporate training, fresher onboarding bootcamps, and custom AI &amp; cloud cohorts tailored for enterprise IT delivery.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
              <Button
                asChild
                className="h-11 rounded-full bg-primary px-6 text-sm text-primary-foreground shadow-none hover:bg-action-hover"
              >
                <a href="#contact">Discuss Requirements</a>
              </Button>
              <LearnMoreLink href="#capabilities">Explore Verticals</LearnMoreLink>
            </div>
          </motion.div>

          <motion.div className="mt-12 w-full max-w-4xl sm:mt-14" style={{ scale: previewScale }}>
            <CohortPreview />
          </motion.div>
          <div className="mt-auto hidden items-center gap-2 pt-10 text-xs text-muted-foreground sm:flex">
            <span>Learning built around the work ahead</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </div>
        </section>

        <section id="why-rehas" className="scroll-mt-12 bg-ocean-gradient py-24 text-ink-foreground sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.45 }}
              variants={reveal}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
              className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-x-16"
            >
              <div>
                <p className="text-sm font-medium text-ink-muted">WHY REHAS TECHNOLOGIES</p>
                <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Built for enterprise scale.</h2>
              </div>
              <p className="max-w-md text-base leading-7 text-ink-muted lg:pb-1">
                The right instructors, environments, and learning plans—ready to move with your teams.
              </p>
            </motion.div>

            <motion.div
              className="mt-12 grid gap-x-10 gap-y-11 border-b border-ink-border pb-11 sm:grid-cols-2 lg:grid-cols-3"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
              }}
            >
              {strengths.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    variants={reveal}
                    transition={{ duration: reduceMotion ? 0 : 0.65, ease: EASE }}
                    className="border-t border-ink-border pt-6"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex size-10 items-center justify-center rounded-xl bg-ink-tile">
                        <Icon className="size-5 text-ink-foreground" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium tracking-[0.18em] text-ink-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold leading-6 text-ink-foreground">{item.title}</h3>
                    <p className="mt-2.5 max-w-sm text-sm leading-6 text-ink-muted">{item.body}</p>
                  </motion.div>
                );
              })}
            </motion.div>

            <motion.article
              id="about"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
              className="mt-16 overflow-hidden rounded-3xl border border-ink-border bg-ink-card"
            >
              <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
                <div className="flex items-center gap-5">
                  <img
                    src={ceoPortrait.url}
                    alt="S. Harishankar, Chief Executive Officer of Rehas Technologies"
                    className="size-14 shrink-0 rounded-full object-cover ring-1 ring-ink-border"
                  />
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] text-ink-muted">EXECUTIVE LEADERSHIP</p>
                    <h3 className="mt-2.5 text-2xl font-semibold tracking-tight sm:text-3xl">S. Harishankar</h3>
                    <p className="mt-2 text-sm text-ink-muted">Chief Executive Officer, Rehas Technologies</p>
                  </div>
                </div>
                <div className="border-t border-ink-border pt-6 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-14">
                  <p className="max-w-xl text-base leading-7 text-ink-foreground">
                    Leading the development of practitioner-led technical upskilling and fresher onboarding programs
                    for enterprise IT teams across India.
                  </p>
                  <div className="mt-6 flex flex-col items-start gap-3 text-sm text-ink-muted">
                    <span className="inline-flex items-start gap-2">
                      <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      <span className="max-w-xs">Anna Salai (Mount Road), Chennai, Tamil Nadu</span>
                    </span>
                    <a
                      href="https://www.rehastech.com"
                      className="inline-flex items-center gap-2 text-ink-foreground underline-offset-4 hover:underline"
                    >
                      www.rehastech.com <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </section>

        <section id="capabilities" className="scroll-mt-12 overflow-hidden bg-background py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-7">
              <motion.div
                initial={reduceMotion ? false : "hidden"}
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={reveal}
                transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
                className="max-w-2xl"
              >
                <p className="text-sm font-medium text-muted-foreground">CORE TRAINING VERTICALS</p>
                <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Skills for what comes next.</h2>
                <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
                  Focused learning across the technologies and capabilities powering modern delivery teams.
                </p>
              </motion.div>

              <div className="flex gap-2" aria-label="Training verticals controls">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-11 rounded-full border-border bg-card"
                  aria-label="Previous training verticals"
                  onClick={() => scrollRail("previous")}
                >
                  <ArrowLeft className="size-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="size-11 rounded-full border-border bg-card"
                  aria-label="Next training verticals"
                  onClick={() => scrollRail("next")}
                >
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          <div
            ref={railRef}
            className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            aria-label="Training verticals"
          >
            {verticals.map((vertical, index) => {
              const Icon = vertical.icon;
              return (
                <motion.article
                  key={vertical.title}
                  initial={reduceMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.16 }}
                  variants={reveal}
                  transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : index * 0.045, ease: EASE }}
                  className="flex w-[min(82vw,345px)] shrink-0 snap-start flex-col rounded-3xl border border-border bg-card p-6 sm:p-7"
                >
                  <div className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </div>
                  <p className="mt-8 text-xs font-semibold text-muted-foreground">{vertical.category}</p>
                  <h3 className="mt-3 text-2xl font-semibold leading-tight text-foreground">{vertical.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">{vertical.summary}</p>
                </motion.article>
              );
            })}
          </div>
          <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
            <p className="text-xs text-muted-foreground">Swipe to explore all six training verticals.</p>
          </div>
        </section>

        <section id="engagement" className="scroll-mt-12 bg-teal-gradient py-24 text-ink-foreground sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <motion.div
              className="self-start lg:sticky lg:top-28"
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.45 }}
              variants={reveal}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
            >
              <p className="text-sm font-medium text-ink-muted">ENGAGEMENT MODELS</p>
              <h2 className="mt-4 max-w-lg text-4xl font-semibold leading-tight sm:text-5xl">
                Three ways we partner with L&amp;D.
              </h2>
              <p className="mt-5 max-w-md text-base leading-7 text-ink-muted">
                Start with a defined cohort, a focused transition, or a learning plan designed around your goals.
              </p>
              <div className="mt-7">
                <LearnMoreLink href="#contact">Talk through a delivery model</LearnMoreLink>
              </div>
            </motion.div>

            <div className="flex flex-col gap-4">
              {engagementModels.map((item) => (
                <EngagementCard key={item.number} item={item} reduceMotion={reduceMotion} />
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-12 bg-contact-wash py-24 sm:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={reveal}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
              className="flex flex-col"
            >
              <p className="text-sm font-medium text-muted-foreground">CONTACT REHAS TECHNOLOGIES</p>
              <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">Start a conversation.</h2>
              <p className="mt-5 max-w-md text-base leading-7 text-muted-foreground">
                Tell us where your team is headed. We’ll shape a training approach around your people and delivery priorities.
              </p>

              <div className="mt-9 border-t border-border pt-7">
                <p className="text-xs font-medium tracking-[0.12em] text-muted-foreground">YOUR EXECUTIVE POINT OF CONTACT</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">S. Harishankar</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Chief Executive Officer, Rehas Technologies</p>
                <div className="mt-5 flex flex-col items-start gap-3">
                  <a href="tel:+919884095475" className="inline-flex min-h-8 items-center gap-3 text-sm font-medium text-primary hover:underline"><Phone className="size-4" aria-hidden="true" />+91 98840 95475</a>
                  <a href="tel:+919884481939" className="inline-flex min-h-8 items-center gap-3 text-sm font-medium text-primary hover:underline"><Phone className="size-4" aria-hidden="true" />+91 98844 81939</a>
                  <a href="https://www.rehastech.com" className="inline-flex min-h-8 items-center gap-3 text-sm text-muted-foreground hover:text-primary">www.rehastech.com <ArrowUpRight className="size-4" aria-hidden="true" /></a>
                </div>
                <Button asChild className="mt-5 h-11 rounded-full bg-brand-gradient px-5 text-primary-foreground shadow-none hover:opacity-90">
                  <a href="https://wa.me/919884095475" target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" aria-hidden="true" />Chat on WhatsApp</a>
                </Button>
              </div>

              <div className="mt-10 space-y-6">
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Mount Road (Anna Salai)</p>
                    <p className="mt-1 text-sm text-muted-foreground">Chennai – 600002, Tamil Nadu, India</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock3 className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Monday–Saturday</p>
                    <p className="mt-1 text-sm text-muted-foreground">9:30 AM–6:30 PM IST</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={reveal}
              transition={{ duration: reduceMotion ? 0 : 0.7, ease: EASE }}
              className="border-t border-border pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0"
            >
              <form action="https://api.web3forms.com/submit" method="POST" onSubmit={handleInquirySubmit} className="space-y-5">
                <input type="hidden" name="access_key" value="YOUR_WEB3FORMS_ACCESS_KEY" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block space-y-2 text-sm font-medium text-foreground">
                    Name
                    <Input
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                      className="mt-1 h-12 rounded-2xl border-border bg-card px-4 shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-primary/30"
                    />
                  </label>
                  <label className="block space-y-2 text-sm font-medium text-foreground">
                    Role / title
                    <Input
                      name="role"
                      autoComplete="organization-title"
                      placeholder="Engineering Manager"
                      required
                      className="mt-1 h-12 rounded-2xl border-border bg-card px-4 shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-primary/30"
                    />
                  </label>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block space-y-2 text-sm font-medium text-foreground">
                    Work email
                    <Input
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      required
                      className="mt-1 h-12 rounded-2xl border-border bg-card px-4 shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-primary/30"
                    />
                  </label>
                  <label className="block space-y-2 text-sm font-medium text-foreground">
                    Company name
                    <Input
                      name="company"
                      autoComplete="organization"
                      placeholder="Your organization"
                      required
                      className="mt-1 h-12 rounded-2xl border-border bg-card px-4 shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-primary/30"
                    />
                  </label>
                </div>
                <label className="block space-y-2 text-sm font-medium text-foreground">
                  Delivery mode
                  <select
                    name="delivery_mode"
                    required
                    defaultValue=""
                    className="mt-1 flex h-12 w-full appearance-none rounded-2xl border border-border bg-card px-4 text-sm text-foreground shadow-none outline-none transition focus-visible:ring-2 focus-visible:ring-primary/30"
                  >
                    <option value="" disabled>
                      Select a delivery mode
                    </option>
                    <option value="On-Site">On-Site</option>
                    <option value="Live Virtual">Live Virtual</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </label>
                <label className="block space-y-2 text-sm font-medium text-foreground">
                  Training scope
                  <Textarea
                    name="training_scope"
                    placeholder="Tell us about the skills, audience, and timeline you have in mind."
                    required
                    className="mt-1 min-h-36 resize-y rounded-2xl border-border bg-card px-4 py-3 shadow-none placeholder:text-muted-foreground/70 focus-visible:ring-primary/30"
                  />
                </label>

                <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    disabled={inquiryState === "sending"}
                    className="h-11 rounded-full bg-primary px-6 text-sm text-primary-foreground shadow-none hover:bg-action-hover"
                  >
                    {inquiryState === "sending" ? "Sending inquiry…" : "Send inquiry"}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                  <AnimatePresence mode="wait">
                    {inquiryState === "success" && (
                      <motion.p
                        key="success"
                        role="status"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="text-sm text-primary"
                      >
                        Thanks—your inquiry has been sent.
                      </motion.p>
                    )}
                    {inquiryState === "error" && (
                      <motion.p
                        key="error"
                        role="alert"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="text-sm text-destructive"
                      >
                        We couldn’t send this just now. Please try again later.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="space-y-3">
            <a href="#top" aria-label="Rehas Technologies home"><BrandLogo lazy /></a>
            <p>© 2026 Rehas Technologies. All rights reserved.</p>
            <p>Mount Road, Chennai · <a href="https://www.rehastech.com" className="hover:text-primary">www.rehastech.com</a></p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer navigation">
            <a className="transition-colors hover:text-foreground" href="#capabilities">Capabilities</a>
            <a className="transition-colors hover:text-foreground" href="#engagement">Delivery Models</a>
            <a className="transition-colors hover:text-foreground" href="#about">About</a>
            <a className="transition-colors hover:text-foreground" href="#contact">Contact</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}