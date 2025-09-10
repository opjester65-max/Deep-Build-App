import React, { useRef } from 'react';
import ServicesQuiz from '../quiz/ServicesQuiz';
import { TransitionLink } from '../layout/TransitionLink';
import CountdownTimer from '../common/CountdownTimer';

const logoSrc = "deepbuildlogo.jpg";
const googleFormBaseUrl = "https://docs.google.com/forms/d/e/1FAIpQLSccZrlgzkX6it41kldf4uRFN5BBP5dMHZoIzod4Kpe-6Ft30w/viewform";
const unsurePrefill = `${googleFormBaseUrl}?usp=pp_url&entry.1911092689=${encodeURIComponent("Not sure—recommend for me — Can’t decide? Let us recommend")}`;


const servicesData = [
  {
    title: "AI Workflow Builder",
    description: "Your profit is leaking through repetitive tasks, slow handoffs, and preventable errors. We engineer AI-powered workflows that route leads instantly, update records in real time, trigger approvals automatically, and keep teams in sync—quietly, reliably, and 24/7. It feels like adding an invisible operations team that never drops a ball, while your actual team focuses on revenue.",
    impact: "Expect a 30–60% reduction in manual hours on target processes, 2–5x faster response times, and materially fewer errors—direct lifts to margin and conversion.",
    deliverable: "End-to-end automations across CRM, support, billing, and ops with observability, alerts, and rollback safety—built to scale with your stack.",
    why: "We blend AI logic with brand nuance, so every automated touchpoint feels human, on-voice, and conversion-focused.",
    formValue: "AI Workflow Builder — Automate tasks; reclaim lost hours"
  },
  {
    title: "AI Plug & Play",
    description: "AI that lives in a separate tab doesn’t move KPIs. We embed intelligence directly where users act—your site, app, CRM, and dashboards—so search understands intent, chat resolves with context, and recommendations adapt in real time. It’s the difference between “AI present” and “AI profitable.”",
    impact: "10–25% higher conversion on key journeys and measurable retention gains from personalized experiences; lower tool bloat and switching costs.",
    deliverable: "Native AI features (smart search, chat, recs, summarization) that reduce friction and compound value across your entire product.",
    why: "We integrate for outcomes, not demos—clean data flows, performance discipline, and UX that signals trust instantly.",
    formValue: "AI Plug & Play — Integrate AI seamlessly into systems"
  },
  {
    title: "AI Agent Builder",
    description: "Generic bots collapse under real work. We build role-specific AI agents—sales, support, research, ops—trained on your data, connected to your tools, and governed by your SOPs. They don’t just chat; they retrieve, decide, and complete tasks with your brand voice and standards.",
    impact: "24/7 coverage that captures otherwise-missed demand; consistent quality that scales without headcount; higher CSAT from faster, correct answers.",
    deliverable: "Agents with tool use, retrieval, and guardrails, mapped to KPIs (AHT, FCR, SQLs, NPS) and instrumented to improve.",
    why: "Data-aligned, safety-tuned, and brand-perfect agents—engineered for reliability, not theatre.",
    formValue: "AI Agent Builder — Custom agents delivering real-world results"
  },
  {
    title: "AI Avatar Creator & Manager",
    description: "Forge your digital twin—24/7. Command attention around the clock with an AI avatar built from your likeness or any persona. Your avatar speaks in your voice, crafts dynamic posts, and runs your social channels non-stop—driving follower growth, engagement, and conversions while you focus on strategy.",
    impact: "24/7 branded presence that grows your audience and sales—no extra hires, no downtime.",
    deliverable: "Custom avatar synthesis, voice cloning, content scripts, plus full social-media management (posts, replies, stories, visuals).",
    why: "We pair advanced avatar generation with AI-driven content strategy and analytics—your digital influencer, optimized for real results.",
    formValue: "AI Avatar Creator & Manager — Create and manage AI influencers"
  },
  {
    title: "AI Team Replacer",
    description: "Scaling repetitive roles by hiring is a spiral of cost and inconsistency. We replace routine tasks with dependable AI agent squads for calls, emails, scheduling, and support—complete with QA and smart escalation. Elastic capacity becomes your default, not your dream.",
    impact: "Replace variable labor on repeatable tasks; achieve predictable unit costs and faster SLAs without burnout or attrition risk.",
    deliverable: "Always-on execution with audit trails, compliance safeguards, and performance dashboards leadership can trust.",
    why: "We design for resilience—observability, escalation logic, and feedback loops that compound accuracy over time.",
    formValue: "AI Team Replacer — Replace roles; scale without hiring"
  },
  {
    title: "AI Website & App Builder",
    description: "A beautiful site that doesn’t convert is an expensive brochure. We ship high-performance websites and apps with AI-native features—intent-aware search, conversational help, and personalization—so every session feels curated and every click moves the funnel.",
    impact: "20–40% lift in conversion on key pages, improved SEO engagement metrics, and higher LTV from smarter experiences.",
    deliverable: "Premium design, fast load, and intelligent UX that earns trust in seconds—built to iterate quickly without breaking brand.",
    why: "Storytelling meets system design—every pixel has a job, every flow has a metric, and the stack stays future-ready.",
    formValue: "Website & App Builder — Build intelligent, conversion-focused web experiences"
  },
  {
    title: "AI Ad Lab",
    description: "CPMs are rising; creative fatigue is rising faster. We turn AI into a creative engine—rapidly generating, iterating, and testing hooks, visuals, and voiceovers—so you find winners before your budget finds losers.",
    impact: "Faster testing loops reduce CAC and improve ROAS; 3–10x more creative variations without 3–10x cost.",
    deliverable: "Performance-ready ads across channels with structured testing plans and clear keep/kill decisions.",
    why: "Narrative psychology plus data discipline—“viral” becomes a repeatable operating system, not a gamble.",
    formValue: "AI Ad Lab — Rapidly test high-converting ad creatives"
  },
  {
    title: "AI Visual Studio",
    description: "Traditional shoots drain time and budget; scaling them breaks consistency. We generate studio-quality product renders, model shots, and brand assets that stay perfectly on-style—delivered at the speed of your calendar, not a crew’s.",
    impact: "Higher CTR and conversion from premium visuals, with production costs reduced dramatically across SKUs and campaigns.",
    deliverable: "On-brand image systems with infinite variations, color-accurate outputs, and platform-ready exports.",
    why: "We treat visuals like a product—style guides codified in AI so your brand looks flawless everywhere.",
    formValue: "AI Visual Studio — On-demand studio-quality visual content creation"
  },
  {
    title: "AI Media Forge",
    description: "Video is the language of the internet, but traditional production can’t match modern content velocity. We craft cinematic explainers, promos, and educational series using AI-assisted scripting, editing, and localization—so your stories scale and your metrics move.",
    impact: "More frequent, higher-quality video increases reach, trust, and sales—feeding every stage of your funnel.",
    deliverable: "Platform-optimized videos with hooks, pacing, and CTAs designed for watch time and conversion.",
    why: "We think like growth operators—production that looks premium and performs predictably.",
    formValue: "AI Media Forge — Produce cinematic videos at scale"
  },
  {
    title: "AI Data Decoder",
    description: "Decisions slow when data is scattered and late. We connect sources, model the truths that matter, and apply AI analysis to surface trends, forecasts, and next-best actions—delivered in dashboards and alerts everyone can act on.",
    impact: "Faster, clearer decisions; waste cut from non-performing channels; focus redirected to profit drivers.",
    deliverable: "A living source of truth that says “double this, fix that, stop this”—with confidence, not guesswork.",
    why: "We turn analysis into action—every chart tied to a lever you can pull today.",
    formValue: "AI Data Decoder — Turn data into real-time insights"
  },
  {
    title: "AI Paperwork Pro",
    description: "Paperwork should accelerate deals, not smother them. We build AI pipelines and templates that generate polished, on-brand contracts, proposals, SOPs, and reports from structured inputs—consistent, compliant, and ready to send.",
    impact: "Shorter cycles win more deals; consistent documents reduce risk and revision overhead.",
    deliverable: "Click-to-document workflows that keep tone, structure, and compliance locked in.",
    why: "Your voice, codified—precision at scale without sacrificing nuance.",
    formValue: "AI Paperwork Pro — Instantly generate polished, on-brand documents"
  },
  {
    title: "AI Growth Blueprint",
    description: "Tools without a strategy create noise, not value. We craft a practical AI roadmap tied to your P&L, prioritize by impact vs. effort, and align teams around a sequence you can execute and measure.",
    impact: "Spend concentrates on initiatives that move numbers; internal alignment increases speed and reduces waste.",
    deliverable: "A defensible plan with governance, KPIs, and quick wins that build momentum and trust.",
    why: "Strategy that ships—designed for execution, not decks.",
    formValue: "AI Growth Blueprint — Build actionable, ROI-driven AI roadmaps"
  },
  {
    title: "AI Agent Tuner",
    description: "Agents drift without discipline. We audit prompts, retrieval, and data; add guardrails and evaluations; and fine-tune with domain knowledge so agents become precise, safe, and scalable—because reliability is the moat.",
    impact: "Higher containment, fewer escalations, stronger CSAT—better brand, lower cost.",
    deliverable: "Measurable accuracy gains, safer behaviors, and the confidence to expand use cases.",
    why: "Instrumented improvement—continuous evals and feedback loops, not guesswork.",
    formValue: "AI Agent Tuner — Fine-tune agents for peak performance"
  },
  {
    title: "AI Learning Lab",
    description: "Static courses fail diverse learners. We build adaptive tutors and tools that adjust explanations, pacing, and practice to how each person learns—turning confusion into comprehension and users into advocates.",
    impact: "Higher completion, better outcomes, more referrals—education that markets itself.",
    deliverable: "Personalized learning experiences with analytics that show what works and why.",
    why: "We design for understanding—human clarity powered by precise AI.",
    formValue: "AI Learning Lab — Personalized learning powered by AI"
  },
  {
    title: "AI Career Booster",
    description: "Professionals who adopt AI outpace those who don’t. We install personal automations, research agents, and writing workflows so you deliver more, stress less, and become the person others rely on.",
    impact: "Productivity per seat rises; standout performers lift team output and customer outcomes.",
    deliverable: "A tailored toolkit that turns daily tasks into fast, reliable wins you can demonstrate.",
    why: "Practical, durable setups—useful on day one and compounding over time.",
    formValue: "AI Career Booster — Automate tasks; elevate professional performance"
  },
  {
    title: "AI Success Coach",
    description: "Tool overload and skill gaps stall transformation. We coach durable AI skills—prompting, workflow design, agent thinking—and curate a simple stack you’ll actually use. Confidence replaces confusion; results replace busywork.",
    impact: "Teams who learn faster execute faster; capability becomes your cultural moat.",
    deliverable: "Clarity on what to use, how to use it, and where it pays off—applied to real work.",
    why: "We teach by building with you—skills that stick because they ship.",
    formValue: "AI Success Coach — Master AI with personalized coaching"
  }
];

const InteractiveServiceCard: React.FC<{
    title: string;
    description: string;
    impact: string;
    deliverable: string;
    why: string;
    formValue: string;
}> = ({ title, description, impact, deliverable, why, formValue }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const card = cardRef.current;
        if (!card) return;

        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const width = card.offsetWidth;
        const height = card.offsetHeight;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);

        const rotateX = (y / height - 0.5) * -15; // Max 7.5 degree rotation
        const rotateY = (x / width - 0.5) * 15;  // Max 7.5 degree rotation

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        card.style.setProperty('--mouse-x', `50%`);
        card.style.setProperty('--mouse-y', `50%`);
    };
    
    const prefilledUrl = `${googleFormBaseUrl}?usp=pp_url&entry.1911092689=${encodeURIComponent(formValue)}`;

    return (
        <div 
            id={id}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="service-priority-card"
        >
            <div className="flex flex-col h-full">
                <h4 className="text-2xl font-bold mb-4 accent-gradient-text">{title}</h4>
                <p className="text-gray-300 mb-6">{description}</p>
                <div className="space-y-4 text-sm mt-auto">
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>Business Impact:</strong>
                            <p className="text-gray-400">{impact}</p>
                        </div>
                    </div>
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>What You Get:</strong>
                            <p className="text-gray-400">{deliverable}</p>
                        </div>
                    </div>
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>Why DeepBuild:</strong>
                            <p className="text-gray-400">{why}</p>
                        </div>
                    </div>
                </div>
            </div>
            <a 
                href={prefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 w-full cta-button"
                aria-label={`Inquire about ${title}`}
            >
                Build This Solution
            </a>
        </div>
    );
};


const ServicesPage: React.FC = () => {
    const handleScrollToServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const servicesSection = document.getElementById('services');
        if (servicesSection) {
            servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="p-4 sm:p-8 md:p-12 lg:p-16">
            <section className="flex flex-col items-center justify-center min-h-screen pt-28 pb-8 text-center">
                <img src={logoSrc} alt="Deep Build Logo" className="mx-auto mb-6 w-32 h-32 object-contain" />
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mt-4 deep-build-title">
                    <span className="master-gradient-text">Deep Build</span>
                    <span className="accent-gradient-text ml-2">Solutions</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mt-4 mb-8">
                    Is your business built to last? In an era of constant disruption, AI is not a luxury—it's your defense. We provide elite AI services to transform your operations, secure your market position, and build an unshakeable competitive edge.
                </p>
                <a href="#services" onClick={handleScrollToServices} className="cta-button pulse-animation">
                    Build Your Defenses
                </a>
            </section>
            
            <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
                <div className="p-8 md:p-12 bg-gray-900 rounded-2xl text-center guarantee-card">
                    <h2 className="text-2xl md:text-3xl font-bold accent-gradient-text mb-4">
                        Our Strategy. Your Supremacy.
                    </h2>
                    <p className="text-lg text-gray-300">
                        Our partnership is built on delivering measurable dominance. If our AI solutions don't create a significant, quantifiable advantage for your business, we will personally re-architect the strategy until your market leadership is undeniable. Your victory is our deliverable.
                    </p>
                </div>
            </section>
            
            <ServicesQuiz />

            <section id="services" className="py-16 md:py-24 max-w-7xl mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold text-center glow-text mb-16">Your Pathways to Market Dominance</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map(service => (
                        <InteractiveServiceCard key={service.title} {...service} />
                    ))}
                </div>
            </section>
            
            <section className="py-20 text-center countdown-container">
                <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: 'var(--color-pink)'}}>Why Wait? Your Future Is Calling.</h2>
                <p className="text-lg text-gray-300 mb-8">Enrollment for our next cohort closes soon.</p>
                <CountdownTimer />
            </section>

            <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
                <div className="bg-gray-900 bg-opacity-80 p-12 rounded-2xl border-purple-500 text-center">
                    {/* FIX: Cast style object to React.CSSProperties to allow custom properties. */}
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text" style={{'--accent-1': 'var(--color-orange)', '--accent-2': '#fdba74'} as React.CSSProperties}>
                        Master the Craft Behind the Strategy
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        True market leaders not only deploy the best technology—they understand it. Empower yourself or your team with the skills to innovate from within.
                    </p>
                    {/* FIX: Cast style object to React.CSSProperties to allow custom properties. */}
                    <TransitionLink to="/learning" className="cta-button" style={{'--accent-1': 'var(--color-orange)', '--accent-2': '#fdba74'} as React.CSSProperties}>
                        Explore Our Courses
                    </TransitionLink>
                </div>
            </section>

             <section className="py-16 md:py-24 max-w-6xl mx-auto px-4">
                <div className="bg-gray-900 bg-opacity-80 p-12 rounded-2xl border-purple-500 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text">
                        Make AI Your Unfair Advantage.
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Tell us where you want the biggest win—automation, agents, apps, content, or data—and we’ll map a practical plan with clear ROI before a single line is built. Choose the partner that makes AI inevitable, not intimidating. DeepBuild turns ambition into advantage.
                    </p>
                    <a href={unsurePrefill} target="_blank" rel="noopener noreferrer" className="cta-button pulse-animation">
                        Start the Conversation
                    </a>
                </div>
            </section>
        </div>
    );
};

export default ServicesPage;