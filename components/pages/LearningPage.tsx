import React, { useRef } from 'react';
import LearningQuiz from '../quiz/LearningQuiz';
import { TransitionLink } from '../layout/TransitionLink';
import CountdownTimer from '../common/CountdownTimer';

const logoSrc = "deepbuildlogo.jpg";

const courses = [
    { id: 'ai-fundamentals', title: 'AI Fundamentals', duration: '2 weeks', certificate: 'Certificate Included', description: 'Master the language of the future. This pathway moves you from passive tech user to an active creator, giving you the foundational principles to communicate, ideate, and build with AI.', opportunity: 'Gain the confidence to own your place in the new economy. This is your first step toward indispensability.' },
    { id: 'prompt-engineering', title: 'Prompt Engineering Masterclass', duration: '4 Weeks', certificate: 'Certificate Included', description: 'This is the core skill for a new generation of leaders. You will learn to command AI with precision and art, transforming your ideas into high-value outcomes and tangible results.', opportunity: 'Your words become your most valuable asset. Command premium value for a skill that is both creative and critical.' },
    { id: 'generative-visuals', title: 'Generative AI for Visuals', duration: '4 weeks', certificate: 'Certificate Included', description: 'Become a one-person creative agency. This pathway unlocks your ability to generate world-class images, videos, and brand assets in minutes, not weeks.', opportunity: 'Turn your imagination into a powerful, profitable engine. Lead the visual revolution.' },
    { id: 'ai-automation', title: 'AI-Powered Automation & Workflow Design', duration: '8 weeks', certificate: 'Certificate Included', description: 'Build systems that create value while you sleep. You\'ll design and deploy intelligent AI agents and workflows that automate entire business processes, freeing human potential for higher-level strategy.', opportunity: 'Become a high-value solutions architect. Your expertise will be sought after to build the businesses of tomorrow.' },
    { id: 'vibe-coding', title: 'Vibe Coding: The Future of Software Development', duration: '6 weeks', certificate: 'Certificate Included', description: 'The era of traditional coding is over. Learn to co-create with AI, building complex, intelligent applications with a fraction of the time and effort.', opportunity: 'Become a 10x developer. Evolve into a highly sought-after engineer who builds smarter, not just harder.' },
    { id: 'ai-engineering-pro', title: 'Certified AI Engineering Professional', duration: '10 weeks', certificate: 'Certified AI Engineer', description: 'This is your ascent to the top 1%. This masterclass is an intensive journey that transforms you into a certified AI Engineer, capable of architecting the complex AI systems that power global industry.', opportunity: 'Unlock elite, high-impact career opportunities. The future is built by engineers, and you will be among the best.' },
    { id: 'business-strategy', title: 'AI Business Strategy & Integration', duration: 'Per session', certificate: 'Strategy & Action Plan', description: 'Stop guessing. In this one-on-one consultation, we provide a custom blueprint to integrate AI, slash costs, increase revenue, and outperform competitors. This is a strategic partnership that delivers massive ROI.', opportunity: 'Get a direct line to an expert who can unlock new levels of efficiency and revenue for your business.' },
    { id: 'tool-mastery', title: 'Specialized AI Tool Mastery', duration: '2 days', certificate: 'Certificate Included', description: 'Why struggle with a new tool when you can master it in two days? This intensive session gives you a deep-dive into a single AI application, unlocking all its secrets and making you the go-to expert.', opportunity: 'Become an invaluable asset to any team by becoming an expert in a specific, high-demand tool.' },
    { id: 'power-user', title: 'The AI Power-User Accelerator', duration: '10 days', certificate: 'Certificate Included', description: 'Go from novice to a force of nature in ten days. This course packs the mastery of five essential AI tools into one rapid-fire program, giving you a versatile skill set that makes you incredibly valuable.', opportunity: 'Become a full-stack AI user who can adapt to any challenge, making you indispensable.' },
    { id: 'monetization-blueprint', title: 'AI Monetization & Business Blueprint', duration: 'Free with course', certificate: 'Monetization Blueprint', description: 'Your AI skills are valuable—now it\'s time to get paid. This course is a step-by-step guide to building a profitable business around AI, from identifying services to creating a scalable model.', opportunity: 'This isn\'t just about knowledge; it\'s about building a new income stream. Your passion for AI will finally pay off.' }
];

interface Course {
    id: string;
    title: string;
    duration: string;
    certificate: string;
    description: string;
    opportunity: string;
}

const InteractiveCourseCard: React.FC<Course> = ({ id, title, duration, certificate, description, opportunity }) => {
    const cardRef = useRef<HTMLDivElement>(null);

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
    
    const baseUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSfwFaEvAp4n2xTQbuQ1YbWfPHy_Rxvr_LgGOUY-AJL3mev-IQ/viewform';
    const courseOptionString = `${title} (${duration.toLowerCase()})`;
    const prefilledUrl = `${baseUrl}?usp=pp_url&entry.811527617=${encodeURIComponent(courseOptionString)}`;

    return (
        <div 
            id={id}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="service-priority-card"
        >
            <div>
                <h3 className="text-3xl font-bold mb-4 accent-gradient-text">{title}</h3>
                <p className="text-gray-300 mb-6">{description}</p>
                <div className="space-y-4 text-sm">
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>Duration:</strong>
                            <p className="text-gray-400">{duration}</p>
                        </div>
                    </div>
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>Certification:</strong>
                            <p className="text-gray-400">{certificate}</p>
                        </div>
                    </div>
                    <div className="service-bullet">
                        <div className="service-bullet-icon" aria-hidden="true"></div>
                        <div>
                            <strong>The Transformation:</strong>
                            <p className="text-gray-400">{opportunity}</p>
                        </div>
                    </div>
                </div>
            </div>
            <a 
                href={prefilledUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-button mt-auto w-full"
                aria-label={`Enroll in ${title}`}
            >
                Begin Your Transformation
            </a>
        </div>
    );
};

const LearningPage: React.FC = () => {

    const handleScrollToCourses = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        const coursesSection = document.getElementById('courses');
        if (coursesSection) {
            coursesSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <div className="container mx-auto px-4 py-8">
                <header className="text-center py-20 mt-16">
                    <img src={logoSrc} alt="Deep Build Logo" className="mx-auto mb-6 w-32 h-32 object-contain" />
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mt-4 deep-build-title">
                        <span className="master-gradient-text">Deep Build</span> <span className="accent-gradient-text">Learning</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mt-4 mb-8">
                        In a world redefined by AI, your greatest asset is your ability to adapt and create. Don't fear obsolescence—master the tools of creation and become truly indispensable.
                    </p>
                    <a href="#courses" onClick={handleScrollToCourses} className="cta-button pulse-animation">
                        Forge Your Future
                    </a>
                </header>

                <section className="py-20 text-center">
                    <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-lg guarantee-card">
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 accent-gradient-text">Our Commitment. Your Ascension.</h2>
                        <p className="text-lg md:text-xl text-gray-300 mb-8">
                            Our goal isn't just education; it's empowerment. When you enroll in our Certified AI Engineering Professional pathway, your success becomes our mission. We provide <b>personalized career guidance and exclusive mentorship</b> to ensure you don't just land a job—you secure your legacy.
                        </p>
                    </div>
                </section>

                <LearningQuiz />

                <section id="courses" className="py-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 glow-text">Your Skill-Fusion Pathways</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                        {courses.map(course => (
                           <InteractiveCourseCard key={course.id} {...course} />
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
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text">
                           Ready to Build Your Empire?
                        </h2>
                        <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Your new skills are the foundation. Now, let's architect your market dominance with our bespoke business solutions.
                        </p>
                        {/* FIX: Cast style object to React.CSSProperties to allow custom properties. */}
                        <TransitionLink to="/services" className="cta-button" style={{'--accent-1': 'var(--color-blue)', '--accent-2': '#60a5fa'} as React.CSSProperties}>
                            Discover Our Business Solutions
                        </TransitionLink>
                    </div>
                </section>

                 <section className="py-20">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 glow-text">What Our Builders Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <div className="p-6 rounded-lg bg-gray-900 border border-gray-700">
                            <p className="text-gray-300">"The Certified AI Engineering pathway was the single most important investment I've made in my career. I'm not just employed; I'm essential."</p>
                            <div className="mt-4 font-bold text-[var(--text-primary)]">- Jane N., AI Architect</div>
                        </div>
                         <div className="p-6 rounded-lg bg-gray-900 border border-gray-700">
                            <p className="text-gray-300">"Vibe Coding didn't justchange my workflow; it changed my mindset. I'm building things I once thought were impossible."</p>
                            <div className="mt-4 font-bold text-[var(--text-primary)]">- Mark A., Lead Software Innovator</div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default LearningPage;