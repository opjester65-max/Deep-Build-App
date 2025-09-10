import React, { useState, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';

const logoSrc = "deepbuildlogo.jpg";
const applyFormLink = "https://forms.gle/mhY5habftiHqSPbx8";
const rolePrefillFormBaseUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfxREa6A1tOPXWVYVk_EAfWYGqn6qsflLTF-PGpvO2w-Gr6CA/viewform';
const rolePrefillEntryId = 'entry.1274984949';


const programs = [
    {
        title: "Freelance Experts",
        content: "Outcome-based milestones, scoped briefs, async-first collaboration, transparent approvals, and priority routing for consistent performance. Payments are processed per milestone/deliverable with expedited payouts via Wise, PayPal, or bank transfer.",
        outcome: "Project-based contracts"
    },
    {
        title: "Apprenticeships",
        content: "A 6–12 week program with a 10–20 hr/week commitment. Start with competitive rates and receive a guaranteed pay bump upon meeting performance targets. Work on real deliverables with clear acceptance criteria.",
        outcome: "Fast-track to freelance roster"
    },
    {
        title: "Internships",
        content: "A fully remote 8–10 week program (8–15 hrs/week). Receive weekly mentorship, access to office hours, and course credits to build your portfolio with structured, credential-focused projects.",
        outcome: "Verified credential & priority hiring"
    },
    {
        title: "Fellowships",
        content: "Join short, 2–4 week sprints to contribute to flagship DeepBuild initiatives. A focused opportunity to create visible outcomes and gain valuable credentials on high-impact projects.",
        outcome: "Completion bonus & priority placement"
    }
];

const roleFamilies = [
  {
    title: "AI Systems & Automation",
    responsibilities: [
      "**Design:** End-to-end automations across email, approvals, CRMs, data sync, reporting.",
      "**Build:** Orchestrated workflows with retries, error handling, observability.",
      "**Document:** Playbooks, SOPs, and handover notes clients can run.",
    ],
    requiredSkills: [
      "**Process design:** Swimlanes, dependencies, failure modes.",
      "**Automation:** Orchestration, connectors, webhooks, queues, scheduled jobs.",
      "**Data literacy:** Source mapping, validation, logging.",
    ],
    toolFluency: ["<code>Zapier/Make/n8n</code>, serverless functions, webhooks.", "<code>Sheets/Notion/Airtable</code>, SQL basics, CSV/JSON handling.", "Checklists, runbooks, alerting."],
    niceToHave: ["CRM automations", "e-signature/pipeline ops", "billing ops."],
    deliverables: "Workflow diagram + live automation; **Success KPIs:** reduced manual steps, error rate, cycle time.",
    deepBuildKnowledge: ["AI-Powered Automation & Workflow Design", "AI Fundamentals."],
    microAssessment: "Automate a 3-step approval with exception handling and logs.",
  },
  {
    title: "AI Agent Engineering",
    responsibilities: [
      "**Build:** Purpose-built agents for support, sales, research, ops with tool/function calling.",
      "**Tune:** Retrieval (RAG), guardrails, evaluation harness, domain datasets.",
      "**Operate:** A/B test prompts, track failure cases, iterate.",
    ],
    requiredSkills: [
      "**Prompt systems:** System/user patterns, memory strategies, critique loops.",
      "**RAG:** Chunking, embeddings, retrieval ranking, grounding policies.",
      "**Safety:** Escalation paths, hallucination controls, policy adherence.",
    ],
    toolFluency: ["Vector DBs, embedding models", "function/tool calling", "evaluation suites, Postman/API tools."],
    niceToHave: ["Multi-agent routing", "conversational analytics", "analytics dashboards."],
    deliverables: "Agent config + eval report; **Success KPIs:** answer accuracy, containment rate, task completion time.",
    deepBuildKnowledge: ["Prompt Engineering Masterclass", "Certified AI Engineering Professional."],
    microAssessment: "Implement a RAG pipeline for a small corpus with an eval table.",
  },
  {
    title: "AI Product & Experience",
    responsibilities: [
      "**Design:** AI-first UX—intent-aware search, adaptive content, contextual chat.",
      "**Ship:** Performant web/app experiences with clean integrations.",
      "**Optimize:** Experiment design, event tracking, conversion lifts.",
    ],
    requiredSkills: [
      "**Frontend:** Accessible components, performance budgets, state management.",
      "**Product thinking:** Journey mapping, empty-state/edge-state design.",
      "**Integration:** API contracts, eventing, analytics wiring.",
    ],
    toolFluency: ["<code>Next.js/React/Vue</code>, <code>Tailwind/Chakra</code>", "REST/GraphQL, analytics (GA4/Segment)", "A/B tools."],
    niceToHave: ["Design systems", "micro-frontend patterns", "SSR/ISR performance tuning."],
    deliverables: "Feature shipped + metric baseline/after; **Success KPIs:** task success rate, TTV, conversion lifts.",
    deepBuildKnowledge: ["Vibe Coding", "AI Power-User Accelerator."],
    microAssessment: "Build a 'smart search' UI with debounced query + results quality feedback.",
  },
  {
    title: "Data, Insights & Decisioning",
    responsibilities: [
      "**Connect:** Multi-source pipelines, cleaning, transformation, joins.",
      "**Analyze:** Trends, forecasts, next-best actions; build dashboards and alerts.",
      "**Translate:** Clear insight narratives that drive decisions.",
    ],
    requiredSkills: [
      "**ETL/ELT:** Pipelines, reliability, schema evolution.",
      "**Analytics:** KPI design, diagnostic vs. predictive methods.",
      "**Communication:** Insight storytelling with action items.",
    ],
    toolFluency: ["SQL/Notebooks", "BI tools", "CSV/JSON ingest", "basic Python helpful."],
    niceToHave: ["Cohort analysis", "causal inference", "experimentation frameworks."],
    deliverables: "Dashboard + alerting; **Success KPIs:** decision time cut, accurate forecasts, action adoption.",
    deepBuildKnowledge: ["Certified AI Engineering Professional", "AI Fundamentals."],
    microAssessment: "Clean + join 2 sources; produce a KPI dashboard with one insight memo.",
  },
  {
    title: "Creative AI Media & Performance",
    responsibilities: [
      "**Create:** Visuals, videos, scripts, voiceovers, avatar content.",
      "**Test:** Multivariate iterations to performance targets.",
      "**Systemize:** Style kits and pipelines for scale.",
    ],
    requiredSkills: [
      "**Generative media:** Image/video/voice tools; prompt craft; consistency.",
      "**Brand craft:** Story arcs, tone, visual cohesion.",
      "**Experimentation:** Variant design, test cadences, reporting.",
    ],
    toolFluency: ["Gen image/video tools", "NLE + AI plugins", "voice synthesis", "captioning/localization."],
    niceToHave: ["Avatar content ops", "UGC direction", "short-form platform nuances."],
    deliverables: "Creative sets with test report; **Success KPIs:** CTR/engagement/retention improvements.",
    deepBuildKnowledge: ["Generative AI for Visuals", "AI Monetization & Business Blueprint."],
    microAssessment: "Produce 3 hero visual variations that match a provided brand kit.",
  },
  {
    title: "Growth Strategy & Client Outcomes",
    responsibilities: [
      "**Blueprint:** Prioritized AI roadmaps tied to P&L and feasibility.",
      "**Align:** Stakeholders, governance, change management.",
      "**Prove:** Before/after deltas and ROI narratives.",
    ],
    requiredSkills: [
      "**Strategy:** Impact vs. effort, sequencing frameworks.",
      "**Facilitation:** Discovery, alignment, objection handling.",
      "**Measurement:** KPI ladders, leading/lagging indicators.",
    ],
    toolFluency: ["Deck craft", "roadmap tooling", "analytics readouts", "documentation suites."],
    niceToHave: ["Procurement/SOW creation", "executive comms", "workshop design."],
    deliverables: "Roadmap + governance; **Success KPIs:** adoption, milestone hits, measurable lifts.",
    deepBuildKnowledge: ["AI Growth Blueprint", "AI Fundamentals."],
    microAssessment: "Draft a 3-month roadmap with impact/effort matrix and KPI ladder.",
  },
  {
    title: "Education & Community",
    responsibilities: [
      "**Teach:** Live sessions, projects, rubrics across our program suite.",
      "**Coach:** Structured feedback loops that close skill gaps quickly.",
      "**Evolve:** Update curricula with current tools and market needs.",
    ],
    requiredSkills: [
      "**Communication:** Clarity, empathy, structured explanations.",
      "**Portfolio orientation:** Real builds with measurable outcomes.",
      "**Curriculum craft:** Scaffolding, assessments, progression design.",
    ],
    toolFluency: ["Slide/video tooling", "LMS basics", "code/asset sharing", "quiz builders."],
    niceToHave: ["Community moderation", "office hours", "capstone guidance."],
    deliverables: "Session plans, project briefs, learner outcomes; **Success KPIs:** completion, satisfaction, placement.",
    deepBuildKnowledge: ["All DeepBuild courses."],
    microAssessment: "Record a 5-minute micro-lesson + 3-question quiz with answer key.",
  },
];


const RoleFamilyCard: React.FC<{ data: typeof roleFamilies[0], index: number }> = ({ data, index }) => {
    const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.1 });
    const prefilledUrl = `${rolePrefillFormBaseUrl}?usp=pp_url&${rolePrefillEntryId}=${encodeURIComponent(data.title)}`;

    return (
        <div ref={ref} className={`reveal-card role-family-card flex flex-col ${inView ? 'is-visible' : ''}`} style={{ transitionDelay: `${index * 100}ms` }}>
            <div className="flex-grow">
                <h3 className="text-3xl font-bold mb-4 accent-gradient-text">{data.title}</h3>
                
                <h4>Responsibilities</h4>
                <ul className="space-y-2">
                    {data.responsibilities.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
                </ul>

                <h4>Required Skills</h4>
                <ul className="space-y-2">
                    {data.requiredSkills.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
                </ul>

                <h4>Tool Fluency</h4>
                <ul className="space-y-2">
                    {data.toolFluency.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item }} />)}
                </ul>
                
                <h4>Nice-to-Have</h4>
                <ul className="space-y-2">
                    {data.niceToHave.map((item, i) => <li key={i}>{item}</li>)}
                </ul>

                <h4>Deliverables & KPIs</h4>
                <p className="text-gray-400" dangerouslySetInnerHTML={{ __html: data.deliverables }} />

                <h4>DeepBuild Knowledge You'll Apply</h4>
                <p className="text-gray-400">{data.deepBuildKnowledge.join(', ')}</p>

                <div className="micro-assessment">
                    <strong>Micro-Assessment Preview:</strong> {data.microAssessment}
                </div>
            </div>
            <a
                href={prefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button cta-button-glow mt-6 w-full"
                aria-label={`Apply for ${data.title}`}
            >
                Apply for this Role
            </a>
        </div>
    );
};

const HowWeWorkSection = () => (
    <section className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 accent-gradient-text glow-text">How We Work</h2>
        <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-12">
            Our contract model is built on clarity, ownership, and progression. We operate on project-based statements of work, not monthly payroll.
        </p>
        <div className="how-we-work-timeline">
            {/* Step 1: Apply */}
            <div className="timeline-step">
                <div className="timeline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m.75 12 3 3m0 0 3-3m-3 3v-6m-1.5-9H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
                </div>
                <div className="timeline-content">
                    <h3>Apply</h3>
                    <p>Submit your profile and get vetted for our network.</p>
                </div>
            </div>
            {/* Step 2: Review */}
            <div className="timeline-step">
                <div className="timeline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                </div>
                <div className="timeline-content">
                    <h3>Review</h3>
                    <p>Clear SOWs with defined scope, deliverables, and timelines.</p>
                </div>
            </div>
            {/* Step 3: Onboard */}
            <div className="timeline-step">
                <div className="timeline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>
                </div>
                <div className="timeline-content">
                    <h3>Onboard</h3>
                    <p>Simple NDA & work-for-hire terms for clean IP transfer.</p>
                </div>
            </div>
            {/* Step 4: Deliver */}
            <div className="timeline-step">
                <div className="timeline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" /></svg>
                </div>
                <div className="timeline-content">
                    <h3>Deliver</h3>
                    <p>Weekly async updates & peer checkpoints before shipping.</p>
                </div>
            </div>
            {/* Step 5: Grow */}
            <div className="timeline-step">
                <div className="timeline-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" /></svg>
                </div>
                <div className="timeline-content">
                    <h3>Grow</h3>
                    <p>Consistency unlocks bigger scopes and leadership roles.</p>
                </div>
            </div>
        </div>
    </section>
);


const TalentPage: React.FC = () => {
    const [showStickyApply, setShowStickyApply] = useState(false);
    const [isFooterVisible, setIsFooterVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const scrollThreshold = window.innerHeight * 0.3;
            setShowStickyApply(window.scrollY > scrollThreshold);

            // Check if footer is visible to hide the sticky bar and prevent overlap
            const footer = document.querySelector('.footer-container');
            if (footer) {
                const footerRect = footer.getBoundingClientRect();
                setIsFooterVisible(footerRect.top < window.innerHeight);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    const handleScrollToRoles = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('role-families')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <>
            <div className="container mx-auto px-4 py-8">
                <header className="text-center py-20 mt-16">
                    <img src={logoSrc} alt="Deep Build Logo" className="mx-auto mb-6 w-32 h-32 object-contain" />
                    <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mt-4 deep-build-title">
                        <span className="master-gradient-text">Build the Future with Us</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mt-4 mb-8">
                        We invite top-tier talent to collaborate on impactful projects. Join a global network of specialists who ship AI systems, intelligent products, and high-impact learning.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href={applyFormLink} target="_blank" rel="noopener noreferrer" className="cta-button cta-button-glow">
                            Apply Now
                        </a>
                        <a href="#role-families" onClick={handleScrollToRoles} className="font-semibold text-gray-300 hover:text-white transition-colors">
                            Discover Roles
                        </a>
                    </div>
                </header>

                <HowWeWorkSection />
                
                <section className="py-20 max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6 accent-gradient-text glow-text">The DeepBuild Difference</h2>
                    <p className="text-lg text-gray-300">
                        Choose DeepBuild for high-quality projects, professional growth, and a supportive, collaborative environment. We prioritize clear scopes, fast feedback, and project-based contracts that respect your expertise and reward your outcomes.
                    </p>
                </section>

                <section id="collaboration-tracks" className="py-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 glow-text">Program Matrix: How You'll Collaborate</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                        {programs.map((program, index) => (
                            <div key={index} className="program-matrix-card">
                                <h3 className="card-title">{program.title}</h3>
                                <p className="card-content">{program.content}</p>
                                <p className="card-outcome">{program.outcome}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center mt-12 text-gray-400">
                        Everything is remote, scoped, and respectful of your time. No open-ended "free work."
                    </p>
                </section>

                <section id="role-families" className="py-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 glow-text">Role Families</h2>
                    <p className="text-lg text-gray-300 mb-16 max-w-3xl mx-auto text-center">
                        Each family maps to the kind of work we ship. Every card reads like a job post: responsibilities, required skills, tool fluency, nice-to-haves, deliverables, KPIs, and a micro-assessment preview. This keeps things simple, targeted, and high-signal.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {roleFamilies.map((family, index) => (
                            <RoleFamilyCard key={index} data={family} index={index} />
                        ))}
                    </div>
                </section>
                
                <section className="py-20 text-center">
                    <div className="translucent-content-box grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        <div>
                            <h3 className="text-3xl font-bold text-green-400 mb-4">Apply if you...</h3>
                            <p>Ship reliably, communicate clearly, measure impact, and love structured autonomy.</p>
                        </div>
                        <div>
                            <h3 className="text-3xl font-bold text-red-400 mb-4">Not a fit if you...</h3>
                            <p>Need constant supervision, avoid documentation, or prefer time-spent over outcomes.</p>
                        </div>
                    </div>
                </section>
                
                <section className="py-20">
                    <div className="bg-gray-900 bg-opacity-80 p-12 rounded-2xl border-purple-500 text-center max-w-5xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text">
                            Ready to Build with DeepBuild?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Choose your role family and track, link your best work, and tell us how you’ll create outsized impact.
                        </p>
                        <a href={applyFormLink} target="_blank" rel="noopener noreferrer" className="cta-button pulse-animation">
                            Apply to the Talent Network
                        </a>
                    </div>
                </section>
            </div>

            {/* Sticky Apply Bar */}
            <div className={`sticky-apply-bar ${showStickyApply && !isFooterVisible ? 'visible' : ''}`} aria-hidden={!showStickyApply || isFooterVisible}>
                <div className="sticky-apply-content">
                    <span>Ready to make an impact?</span>
                    <a href={applyFormLink} target="_blank" rel="noopener noreferrer" className="cta-button">
                        Apply Now
                    </a>
                </div>
            </div>
        </>
    );
};

export default TalentPage;