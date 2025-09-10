import React, { useState, useEffect, useContext, useRef } from 'react';
import HeroGlobe from '../effects/HeroGlobe';
import { useInView } from '../../hooks/useInView';
import { TransitionLink } from '../layout/TransitionLink';
import { TransitionContext } from '../../contexts/TransitionContext';
import CountdownTimer from '../common/CountdownTimer';
import CountingNumber from '../common/CountingNumber';

const logoSrc = "deepbuildlogo.jpg";

const commandCenterCourses = [
    { id: 'ai-fundamentals', title: 'AI Fundamentals', hook: 'Gain the confidence to own your place in the new economy.', path: '/learning' },
    { id: 'prompt-engineering', title: 'Prompt Engineering Masterclass', hook: 'Command premium value for a skill that is both creative and critical.', path: '/learning' },
    { id: 'generative-visuals', title: 'Generative AI for Visuals', hook: 'Turn your imagination into a powerful, profitable engine.', path: '/learning' },
    { id: 'ai-automation', title: 'AI-Powered Automation', hook: 'Become a high-value solutions architect for the businesses of tomorrow.', path: '/learning' },
    { id: 'vibe-coding', title: 'Vibe Coding', hook: 'Evolve into a highly sought-after engineer who builds smarter, not just harder.', path: '/learning' },
    { id: 'ai-engineering-pro', title: 'Certified AI Engineering Pro', hook: 'Unlock elite, high-impact career opportunities as a top 1% engineer.', path: '/learning' }
];

const commandCenterServices = [
    { id: 'ai-workflow-builder', title: 'AI Workflow Builder', hook: 'Add an invisible operations team that never drops the ball.', path: '/services' },
    { id: 'ai-plug-play', title: 'AI Plug & Play', hook: 'Integrate intelligence that is present, profitable, and performing.', path: '/services' },
    { id: 'ai-agent-builder', title: 'AI Agent Builder', hook: 'Deploy role-specific AI agents that retrieve, decide, and complete tasks.', path: '/services' },
    { id: 'ai-avatar-creator-manager', title: 'AI Avatar Creator & Manager', hook: 'Forge a digital twin that runs your social channels and drives growth while you sleep.', path: '/services' },
    { id: 'ai-team-replacer', title: 'AI Team Replacer', hook: 'Replace routine tasks with dependable AI agent squads that scale on demand.', path: '/services' },
    { id: 'ai-website-app-builder', title: 'AI Website & App Builder', hook: 'Ship high-performance websites and apps with AI-native features.', path: '/services' },
    { id: 'ai-ad-lab', title: 'AI Ad Lab', hook: 'Turn AI into a creative engine that finds winning ads before you find losing budgets.', path: '/services' }
];


// Card for the new Command Center section
const CommandCenterCard: React.FC<{ item: { id: string, title: string, hook: string, path: string }, index: number }> = ({ item, index }) => {
    const [ref, inView] = useInView<HTMLAnchorElement>({ threshold: 0.1 });
    const linkTo = `${item.path}#${item.id}`;

    return (
        <TransitionLink
            to={linkTo}
            ref={ref}
            className={`reveal-card command-center-card ${inView ? 'is-visible' : ''}`}
            style={{ transitionDelay: `${index * 100}ms` }}
        >
            <h3>{item.title}</h3>
            <p>{item.hook}</p>
        </TransitionLink>
    );
};


const quotes = [
    { text: "AI won't take your job, but a person using AI will.", author: "Esther Crawford" },
    { text: "The best way to predict the future is to build it.", author: "Peter Drucker" },
    { text: "The greatest revolution is not technology, but the human-AI collaboration it creates.", author: "Futurist Saying" },
];
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

type QuizAnswers = {
    goal: string;
    challenge: string;
    future: string;
};

type QuizResult = {
    title: string;
    text: string;
    path: string;
    anchor: string;
    ctaText: string;
};

// Main Quiz Option Component
const QuizOption: React.FC<{
    text: string;
    value: string;
    question: keyof QuizAnswers;
    onSelect: (question: keyof QuizAnswers, value: string, e: React.MouseEvent<HTMLDivElement>) => void;
}> = ({ text, value, question, onSelect }) => (
    <div
        className="quiz-option"
        onClick={(e) => onSelect(question, value, e)}
    >
        <p className="option-title">{text}</p>
    </div>
);


// Main Quiz Component
const MainQuiz: React.FC = () => {
    const [step, setStep] = useState(1);
    const [answers, setAnswers] = useState<QuizAnswers>({ goal: '', challenge: '', future: '' });
    const [result, setResult] = useState<QuizResult | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    const handleAnswer = (question: keyof QuizAnswers, value: string, e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.currentTarget;
        target.classList.add('selected');

        setTimeout(() => {
            const newAnswers = { ...answers, [question]: value };
            setAnswers(newAnswers);

            if (step < 3) {
                setStep(step + 1);
            } else {
                showQuizResult(newAnswers);
            }
        }, 300);
    };

    const showQuizResult = (currentAnswers: QuizAnswers) => {
        setStep(4);
        setIsThinking(true);

        setTimeout(() => {
            setIsThinking(false);
            let calculatedResult: QuizResult;
            if (currentAnswers.goal === 'learn' && currentAnswers.challenge === 'knowledge') {
                calculatedResult = { title: 'Start with Foundations', text: 'Your path begins with strong foundations. The "AI Fundamentals" course is your perfect starting point to build with confidence.', path: '/learning', anchor: 'ai-fundamentals', ctaText: 'Explore AI Fundamentals' };
            } else if (currentAnswers.goal === 'transform' && currentAnswers.challenge === 'manual') {
                calculatedResult = { title: 'Automate to Dominate', text: 'Your business is primed for transformation. The "AI Workflow Builder" service will automate operations and build your competitive fortress.', path: '/services', anchor: 'ai-workflow-builder', ctaText: 'Explore This Solution' };
            } else if (currentAnswers.goal === 'learn' && currentAnswers.challenge === 'manual') {
                calculatedResult = { title: 'Master Efficiency', text: 'To conquer inefficiency, you must master automation. The "AI-Powered Automation & Workflow Design" course will make you a high-value solutions architect.', path: '/learning', anchor: 'ai-automation', ctaText: 'Explore Automation Course' };
            } else if (currentAnswers.goal === 'transform' && currentAnswers.challenge === 'creative') {
                calculatedResult = { title: 'Unleash Creativity', text: 'To win in a crowded market, you need better ads, faster. The "AI Ad Lab" will turn your creative process into a high-performance engine.', path: '/services', anchor: 'ai-ad-lab', ctaText: 'Explore the Ad Lab' };
            } else if (currentAnswers.goal === 'both' && currentAnswers.challenge === 'knowledge') {
                calculatedResult = { title: 'Ascend to Elite', text: 'A true visionary needs elite skills. The "Certified AI Engineering Professional" course is your ascent to the top 1% of innovators.', path: '/learning', anchor: 'ai-engineering-pro', ctaText: 'View Certification Path' };
            } else {
                calculatedResult = { title: 'Forge Your Legacy', text: 'You are a visionary, ready to lead the charge. A powerful fusion of our learning pathways and business solutions will forge your legacy. We recommend starting with a custom strategy.', path: '/services', anchor: 'ai-growth-blueprint', ctaText: 'Build Your Growth Blueprint' };
            }
            setResult(calculatedResult);
        }, 1500); // Simulate thinking time
    };
    
    const restartQuiz = () => {
        setStep(1);
        setAnswers({ goal: '', challenge: '', future: '' });
        setResult(null);
    };
    
    return (
         <section id="quiz" className="py-20 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text glow-text"><span className="star">★</span> The AI Pathfinder: Discover Your Place in the New Era <span className="star">★</span></h2>
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">This brief assessment will reveal your readiness for the AI revolution and chart a personalized course for your legacy.</p>
            
            <div className="max-w-3xl mx-auto quiz-body text-left">
                {step === 1 && (
                    <>
                        <p className="quiz-question">1. What is your immediate focus?</p>
                        <div className="space-y-3">
                            <QuizOption text="Acquire indispensable AI skills" value="learn" question="goal" onSelect={handleAnswer} />
                            <QuizOption text="Future-proof my business or career" value="transform" question="goal" onSelect={handleAnswer} />
                            <QuizOption text="Both: Lead the charge" value="both" question="goal" onSelect={handleAnswer} />
                        </div>
                    </>
                )}
                {step === 2 && (
                    <>
                        <p className="quiz-question">2. What is the primary obstacle you face?</p>
                        <div className="space-y-3">
                             <QuizOption text="A gap in AI knowledge" value="knowledge" question="challenge" onSelect={handleAnswer} />
                             <QuizOption text="Operational inefficiencies and rising costs" value="manual" question="challenge" onSelect={handleAnswer} />
                             <QuizOption text="The need for scalable, high-quality content" value="creative" question="challenge" onSelect={handleAnswer} />
                        </div>
                    </>
                )}
                {step === 3 && (
                    <>
                        <p className="quiz-question">3. What does your 5-year vision look like?</p>
                        <div className="space-y-3">
                            <QuizOption text="An indispensable leader in my field" value="leader" question="future" onSelect={handleAnswer} />
                            <QuizOption text="An industry titan with a resilient business" value="titan" question="future" onSelect={handleAnswer} />
                            <QuizOption text="A visionary creator shaping the future" value="visionary" question="future" onSelect={handleAnswer} />
                        </div>
                    </>
                )}
                
                {step === 4 && (
                    <>
                        {isThinking && (
                            <div className="typing-indicator" aria-label="AI is thinking">
                                <span></span><span></span><span></span>
                            </div>
                        )}
                        {result && !isThinking && (
                            <div id="result" className="text-center">
                                <h3 className="text-2xl font-bold mb-4">Your Personalized Recommendation:</h3>
                                <div id="recommendation-content" className="text-left p-6 bg-gray-800 rounded-lg">
                                    <h4 className="text-xl font-bold accent-gradient-text mb-2">{result.title}</h4>
                                    <p className="text-gray-300 mb-6">{result.text}</p>
                                    <TransitionLink
                                        to={`${result.path}#${result.anchor}`}
                                        className="cta-button home-cta-blue cta-button-glow w-full"
                                    >
                                        {result.ctaText}
                                    </TransitionLink>
                                </div>
                                <button onClick={restartQuiz} className="bg-[var(--bg-tertiary)] font-bold py-3 px-8 rounded-full mt-6 hover:bg-[var(--border-primary)] transition-colors">
                                    Restart Quiz
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
};

const SecondaryHeroSection: React.FC<{ sectionRef: React.RefObject<HTMLDivElement | null> }> = ({ sectionRef }) => {
    const [joinedCount, setJoinedCount] = useState(() => Math.floor(Math.random() * 101) + 100);
    const hasBeenViewed = useRef(false);

    useEffect(() => {
        const element = sectionRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    if (hasBeenViewed.current) {
                        const increment = Math.floor(Math.random() * 5) + 1;
                        setJoinedCount(prevCount => prevCount + increment);
                    }
                    hasBeenViewed.current = true;
                }
            },
            {
                threshold: 0.5,
            }
        );

        observer.observe(element);

        return () => {
            if (element) {
                observer.unobserve(element);
            }
        };
    }, [sectionRef]);


    const handleScrollToQuiz = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('quiz')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section ref={sectionRef} className="text-center py-24 md:py-32 flex flex-col items-center justify-center min-h-screen">
            <div className="relative z-10 max-w-4xl mx-auto px-4">
                <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight" style={{textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>
                    AI Is Redefining Jobs—Lead or Lose by 2025!
                </h1>
                <h2 className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
                    Deep Build empowers you to master AI and transform your future.
                </h2>
                
                <div className="flex justify-center mb-8">
                    <a href="#quiz" onClick={handleScrollToQuiz} className="cta-button home-cta-pink cta-button-glow text-lg">
                        Secure Your Future
                    </a>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <TransitionLink
                        to="/learning"
                        className="cta-button home-cta-orange cta-button-glow text-lg"
                        style={{'--accent-1': 'var(--color-orange)', '--accent-2': '#fdba74'} as React.CSSProperties}
                    >
                        Explore Learning
                    </TransitionLink>
                    <TransitionLink
                        to="/services"
                        className="cta-button home-cta-blue cta-button-glow text-lg"
                        style={{'--accent-1': 'var(--color-blue)', '--accent-2': '#60a5fa'} as React.CSSProperties}
                    >
                        Discover Solutions
                    </TransitionLink>
                </div>

                <div className="mt-12 text-center">
                    <p className="bg-gray-900 bg-opacity-50 text-orange-400 font-bold py-2 px-5 rounded-full inline-block border border-orange-400/30">
                        <CountingNumber endValue={joinedCount} duration={1000} />+ Joined Today
                    </p>
                </div>
            </div>
        </section>
    );
};

const testimonials = [
  {
    role: "Founder of a Wellness App",
    quote: "DeepBuild didn't just build our platform; they untangled a year's worth of mess in weeks. We're now profitable because of them.",
    problem: "Our previous development partner left us with a broken backend and a user experience that was hemorrhaging sign-ups. We were stuck and losing money every day, with a codebase so tangled no one wanted to touch it.",
    impact: "From our very first meeting, the team understood our vision. They didn't just fix the code; they rebuilt our system with a strategic vision that revitalized our business. The trust we have in their team is absolute. They are our go-to for everything."
  },
  {
    role: "Owner of a Family-Run E-commerce Business",
    quote: "Our conversion rate jumped 40% after they integrated their AI recommendation engine. It was like they found a hidden revenue stream.",
    problem: "We were struggling with high cart abandonment and a slow, generic storefront. Our product pages weren't converting, and we couldn't figure out why customers were leaving without buying.",
    impact: "DeepBuild overhauled our site for speed and implemented an AI-powered product recommendation engine that personalized the shopping experience. The results were immediate and transformative. They didn't just give us a faster website; they gave us a smarter one."
  },
  {
    role: "Head of R&D at a Med-Tech Startup",
    quote: "The intuitive UI they designed for our complex data visualization tool is now helping doctors make faster, more accurate decisions. It’s a game-changer.",
    problem: "We had powerful diagnostic technology, but the interface for doctors was cluttered and difficult to interpret, leading to slow adoption. We needed to translate immense complexity into absolute clarity.",
    impact: "The DeepBuild team became experts in our domain. They designed a clean, intuitive interface that visualizes data in a way that’s both powerful and simple to understand. The feedback from clinicians has been phenomenal."
  },
  {
    role: "Marketing Director at a Fintech Company",
    quote: "The 'AI Ad Lab' found winning ad creatives in a week that would have taken my team a quarter to discover. Our CAC has been slashed in half.",
    problem: "Our customer acquisition costs were spiraling out of control. We were burning through our budget testing ad creatives with little to no success, and our team was facing creative burnout.",
    impact: "Their AI Ad Lab was like a cheat code. It generated and tested hundreds of ad variations, identifying top-performers with ruthless efficiency. We're now acquiring customers profitably and have a repeatable system for creative testing."
  },
  {
    role: "Solo Entrepreneur & Content Creator",
    quote: "DeepBuild's AI Avatar now runs my social media, and my audience has grown by 300%. I finally have time to actually create.",
    problem: "I was spending 80% of my time on the tedious work of scheduling posts, responding to comments, and trying to keep up with trends. My creative work—the reason I started—was suffering.",
    impact: "They created a digital version of me that handles all my social media. It posts, engages, and even generates content ideas in my voice. It's the best team member I've ever hired, and it's allowed me to reclaim my time and my passion."
  },
  {
    role: "Non-Profit Program Manager",
    quote: "Their AI-powered data decoder helped us identify our most impactful programs. We're now serving our community more effectively.",
    problem: "We were data-rich but insight-poor. We had years of program data in spreadsheets but struggled to identify which initiatives were actually making a difference, making strategic planning feel like guesswork.",
    impact: "DeepBuild built a system that unified our scattered data and used AI to surface key insights. For the first time, we have a clear, data-backed understanding of our impact, which has been invaluable for securing new funding."
  },
  {
    role: "Real Estate Brokerage Owner",
    quote: "The AI Agent they built handles 80% of initial lead inquiries, 24/7. My agents are now closing more high-value deals.",
    problem: "Our agents were overwhelmed with unqualified leads and tedious initial inquiries, many of which came in after hours. They were wasting valuable time on conversations that went nowhere.",
    impact: "The AI agent they deployed is a game-changer. It qualifies leads, answers common questions, and schedules appointments around the clock. My team can now focus exclusively on serious buyers and sellers, and our commission volume reflects that."
  },
  {
    role: "Creator of an Online Course Platform",
    quote: "Student engagement is up, and our churn is down. The AI Learning Lab they built personalizes the experience for every single user. It's magic.",
    problem: "Our one-size-fits-all course structure was leading to low completion rates and high student churn. We couldn't cater to individual learning paces or styles, and it was hurting our brand.",
    impact: "They engineered an AI-powered learning experience that adapts to each student. It recommends relevant content, adjusts quiz difficulty, and provides personalized feedback. Our platform is now seen as a premium, student-centric destination."
  },
  {
    role: "Head of Operations for a Logistics Firm",
    quote: "The AI workflow they built for us eliminated over 20 hours of manual data entry per week, per person. A complete operational transformation.",
    problem: "Our logistics coordination was a mess of emails, phone calls, and manual spreadsheet updates. It was slow, prone to human error, and incredibly inefficient, costing us time and money on every single shipment.",
    impact: "DeepBuild created a centralized AI workflow that automates everything from order processing to dispatch and tracking. The system is flawless, providing real-time visibility and eliminating costly errors. It's the operational backbone we always needed."
  },
  {
    role: "Owner of a Boutique Digital Agency",
    quote: "We now offer AI-powered services to our clients, thanks to DeepBuild. They didn't just help us; they helped us grow our entire business model.",
    problem: "Our clients were starting to ask for AI solutions, and we had no in-house expertise. We were at risk of being seen as outdated and were losing bids to more tech-savvy agencies.",
    impact: "Partnering with DeepBuild was the best strategic decision we've made. We now white-label their AI services, allowing us to offer cutting-edge solutions to our clients. Our perceived value has skyrocketed, and we're winning larger, more profitable contracts."
  }
];

const TestimonialsSection: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalCards = testimonials.length;
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleNext = () => {
        setActiveIndex((prevIndex) => (prevIndex + 1) % totalCards);
    };

    const handlePrev = () => {
        setActiveIndex((prevIndex) => (prevIndex - 1 + totalCards) % totalCards);
    };
    
    const handleCardClick = (index: number) => {
        setActiveIndex(index);
    };

    const getCardStyle = (index: number): React.CSSProperties => {
        let offset = index - activeIndex;
        // Handle wrap-around for a circular effect
        if (offset > totalCards / 2) {
            offset -= totalCards;
        } else if (offset < -totalCards / 2) {
            offset += totalCards;
        }

        const isVisible = Math.abs(offset) <= 2; // Show up to 5 cards (center, 2 on each side)

        // Responsive values for a better experience on different devices
        const xTranslateMultiplier = isMobile ? 60 : 45;
        const zTranslate = isMobile ? -100 : -200;
        const scale = isMobile ? 0.85 : 0.8;
        const blur = isMobile ? '1px' : '2px';

        let transform = `translateX(${offset * xTranslateMultiplier}%) scale(0.7)`;
        let opacity = 0;
        let zIndex = 0;
        let filter = `blur(4px)`;

        if (isVisible) {
            switch (offset) {
                case 0: // Center card
                    transform = 'translateX(0) translateZ(0) rotateY(0) scale(1)';
                    opacity = 1;
                    zIndex = 10;
                    filter = 'blur(0px)';
                    break;
                case 1: // Right card
                    transform = `translateX(${xTranslateMultiplier}%) translateZ(${zTranslate}px) rotateY(-35deg) scale(${scale})`;
                    opacity = 0.8;
                    zIndex = 5;
                    filter = `blur(${blur})`;
                    break;
                case -1: // Left card
                    transform = `translateX(-${xTranslateMultiplier}%) translateZ(${zTranslate}px) rotateY(35deg) scale(${scale})`;
                    opacity = 0.8;
                    zIndex = 5;
                    filter = `blur(${blur})`;
                    break;
                case 2: // Far right card
                    transform = `translateX(${xTranslateMultiplier * 1.8}%) translateZ(${zTranslate * 2}px) rotateY(-45deg) scale(${scale * 0.9})`;
                    opacity = 0.4;
                    zIndex = 1;
                    filter = 'blur(4px)';
                    break;
                case -2: // Far left card
                    transform = `translateX(-${xTranslateMultiplier * 1.8}%) translateZ(${zTranslate * 2}px) rotateY(45deg) scale(${scale * 0.9})`;
                    opacity = 0.4;
                    zIndex = 1;
                    filter = 'blur(4px)';
                    break;
                default:
                    // Hide other cards further away
                    transform = `translateX(${offset * xTranslateMultiplier}%) scale(0.5)`;
                    opacity = 0;
                    zIndex = 0;
                    break;
            }
        }

        return {
            transform,
            opacity,
            zIndex,
            filter,
            transition: 'all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1)',
            pointerEvents: isVisible ? 'auto' : 'none',
        };
    };

    return (
        <section id="testimonials" className="py-20 text-center overflow-hidden">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text glow-text">Voices of Our Partners</h2>
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
                We don't just build products; we build partnerships that drive real-world results.
            </p>
            <div className="testimonial-carousel-wrapper">
                <div className="testimonial-carousel">
                    {testimonials.map((testimonial, index) => (
                        <div
                            className={`carousel-card-wrapper ${index === activeIndex ? 'is-active-card' : ''}`}
                            key={index}
                            style={getCardStyle(index)}
                            onClick={() => handleCardClick(index)}
                            aria-label={`View testimonial from ${testimonial.role}`}
                        >
                            <div className="testimonial-card">
                                <h3 className="testimonial-card-quote">"{testimonial.quote}"</h3>
                                <div className="testimonial-card-story">
                                    <h4>The Problem</h4>
                                    <p>{testimonial.problem}</p>
                                    <h4>The DeepBuild Impact</h4>
                                    <p>{testimonial.impact}</p>
                                </div>
                                <strong className="testimonial-card-author">– {testimonial.role}</strong>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="testimonial-nav">
                <button onClick={handlePrev} aria-label="Previous testimonial">‹</button>
                <button onClick={handleNext} aria-label="Next testimonial">›</button>
            </div>
        </section>
    );
};


const MainPage: React.FC = () => {
    const { playTransition } = useContext(TransitionContext);
    const [splashRef] = useInView<HTMLDivElement>({ threshold: 0.5 });
    const [isSplashComplete, setIsSplashComplete] = useState(false);
    const [activeFilter, setActiveFilter] = useState<'courses' | 'services'>('courses');
    
    useEffect(() => {
        const animationPlayed = sessionStorage.getItem('homeAnimationPlayed');
        if (!animationPlayed) {
            playTransition();
            sessionStorage.setItem('homeAnimationPlayed', 'true');
        }
    }, [playTransition]);

    useEffect(() => {
        const timer = setTimeout(() => setIsSplashComplete(true), 1500);
        return () => clearTimeout(timer);
    }, []);
    
    const filteredItems = activeFilter === 'courses' ? commandCenterCourses : commandCenterServices;

    const stars = [
        { '--orbit-radius': '250px', animationDuration: '20s', animationDelay: '0s', background: 'var(--color-pink)' },
        { '--orbit-radius': '350px', animationDuration: '30s', animationDelay: '-5s', background: 'var(--color-orange)' },
        { '--orbit-radius': '450px', animationDuration: '45s', animationDelay: '-10s', background: 'var(--color-blue)' },
        { '--orbit-radius': '550px', animationDuration: '60s', animationDelay: '-15s', background: 'var(--text-primary)' },
        { '--orbit-radius': '650px', animationDuration: '70s', animationDelay: '-20s', background: 'var(--color-pink)' },
        { '--orbit-radius': '750px', animationDuration: '85s', animationDelay: '-25s', background: 'var(--color-blue)' },
        { '--orbit-radius': '850px', animationDuration: '100s', animationDelay: '-30s', background: 'var(--color-orange)' },
    ];

    const metrics = [
        { value: 40, suffix: '%', label: 'Efficiency Gains Possible' },
        { value: 20, suffix: '%', label: 'Revenue Growth Forecasted' },
        { value: 100, suffix: '+', label: 'Hours of Workflow Automation' },
        { value: 50, suffix: '%', label: 'Reduction in OpEx Targeted' },
        { value: 10, suffix: 'x', label: 'Faster Decision-Making' },
        { value: 75, suffix: '%', label: 'Skill Mastery Acceleration' },
        { value: 3.5, suffix: 'x', label: 'Avg. Client ROI' },
        { value: 50, suffix: '%', label: 'Max Cost Reduction' },
    ];

    return (
        <>
            <div className="orbiting-stars-background">
                {stars.map((star, index) => (
                    <div key={index} className="orbiting-star" style={{ ...star, background: star.background } as React.CSSProperties}></div>
                ))}
            </div>

            <section id="hero-splash" className="relative flex flex-col items-center justify-center min-h-screen w-full overflow-hidden z-30">
                <HeroGlobe />
                <div id="hero-splash-content" className="relative z-20 flex flex-col items-center justify-center w-screen h-screen">
                    <img src={logoSrc} alt="Deep Build Logo"
                        className="w-28 h-28 md:w-36 md:h-36 object-contain block mb-4 transition-opacity duration-1000 ease-[cubic-bezier(.4,2,.6,1)]"
                        style={{ opacity: isSplashComplete ? 1 : 0, transform: `scale(${isSplashComplete ? 1 : 0.7})` }}
                    />
                    <h1 className="text-center text-6xl sm:text-8xl lg:text-[9vw] font-black leading-none tracking-tighter transition-all duration-1000 ease-[cubic-bezier(.4,2,.6,1)] master-gradient-text"
                        style={{ 
                            opacity: isSplashComplete ? 1 : 0,
                            transform: `translateY(${isSplashComplete ? 0 : '40px'}) scale(${isSplashComplete ? 1 : 0.98})`
                        }}
                    >
                        Deep Build
                    </h1>
                </div>
            </section>

            <SecondaryHeroSection sectionRef={splashRef} />
            
            <section id="command-center" className="py-20 text-center px-4">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text glow-text">AI Command Center</h2>
                <p className="text-lg text-gray-300 mb-12 max-w-3xl mx-auto">Your central hub for all our AI-powered courses and services, designed for immediate impact.</p>
                <div className="command-center-toggle">
                    <button onClick={() => setActiveFilter('courses')} className={activeFilter === 'courses' ? 'active' : ''}>Courses</button>
                    <button onClick={() => setActiveFilter('services')} className={activeFilter === 'services' ? 'active' : ''}>Services</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {filteredItems.map((item, index) => (
                        <CommandCenterCard key={item.id} item={item} index={index} />
                    ))}
                </div>
            </section>

             <section className="py-20 text-center">
                <div className="max-w-4xl mx-auto p-8">
                     <h2 className="text-3xl md:text-4xl font-bold mb-4 italic text-gray-300">"{randomQuote.text}"</h2>
                     <p className="text-xl text-pink-400">- {randomQuote.author}</p>
                </div>
            </section>
            
            <section className="py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 accent-gradient-text glow-text"><span className="star">★</span> By The Numbers ★</h2>
                <div className="metrics-grid px-4">
                    {metrics.map((metric) => (
                        <div key={metric.label} className="metric-item text-center">
                            <div className="value accent-gradient-text">
                                <CountingNumber endValue={metric.value} duration={2000} />
                                {metric.suffix}
                            </div>
                            <div className="label">{metric.label}</div>
                        </div>
                    ))}
                </div>
            </section>


            <section className="py-20 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text"><span className="star">★</span> We Build Futures, Not Just Features</h2>
                <p className="text-lg text-gray-300 max-w-3xl mx-auto mb-8">
                    Deep Build is your strategic partner in the AI revolution. We fuse transformative education with bespoke, high-impact business solutions. Whether you're upskilling to become indispensable or automating to dominate, we deliver real-world results and an unparalleled return on your future.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-6">
                    <div className="bg-gray-900 bg-opacity-70 border border-pink-500 rounded-xl p-6">
                        <h3 className="text-2xl font-semibold accent-gradient-text mb-2">Master Your Craft</h3>
                        <p className="text-gray-400">Acquire skills that make you invaluable in any economy.</p>
                    </div>
                    <div className="bg-gray-900 bg-opacity-70 border border-pink-500 rounded-xl p-6">
                        <h3 className="text-2xl font-semibold accent-gradient-text mb-2">Achieve Supremacy</h3>
                        <p className="text-gray-400">Deploy solutions that build an unbreachable competitive moat.</p>
                    </div>
                    <div className="bg-gray-900 bg-opacity-70 border border-pink-500 rounded-xl p-6">
                        <h3 className="text-2xl font-semibold accent-gradient-text mb-2">Forge Your Legacy</h3>
                        <p className="text-gray-400">Join our global tribe of innovators and leaders.</p>
                    </div>
                </div>
                <div className="text-orange-400">Questions? Email <a href="mailto:deepbuildx@gmail.com" className="footer-link">deepbuildx@gmail.com</a></div>
            </section>

            <section className="py-20 text-center countdown-container">
                <div className="translucent-content-box">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{color: 'var(--color-pink)'}}>Why Wait? Your Future Is Calling.</h2>
                    <p className="text-lg text-gray-300 mb-8">Enrollment for our next cohort closes soon.</p>
                    <CountdownTimer />
                </div>
            </section>

            <MainQuiz />
            
            <TestimonialsSection />

            <section className="py-20 text-center bg-black bg-opacity-80">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text"><span className="star">★</span> Your Future is Not a Matter of Chance, But of Choice.</h2>
                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-4">
                    <TransitionLink to="/learning" className="cta-button home-cta-orange">Choose to Lead</TransitionLink>
                    <TransitionLink to="/services" className="cta-button home-cta-blue">Choose to Dominate</TransitionLink>
                    <a href="mailto:deepbuildx@gmail.com" className="cta-button home-cta-pink">Start the Conversation</a>
                </div>
            </section>
        </>
    );
};

export default MainPage;