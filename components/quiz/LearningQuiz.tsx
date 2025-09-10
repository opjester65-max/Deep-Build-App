import React, { useState } from 'react';

const recommendations: { [key: string]: { title: string; text: string; id: string; } } = {
    'basics': {
        title: 'AI Fundamentals',
        text: 'This is where every great journey begins. This course will illuminate the core concepts of AI and give you the foundational knowledge you need to build with confidence. It\'s the first step to owning your future.',
        id: 'ai-fundamentals'
    },
    'prompt': {
        title: 'Prompt Engineering Masterclass',
        text: 'Your voice is your most powerful tool. This course will teach you to command AI with unparalleled precision, transforming your ideas into reality. This is the art of influence, and you are the master.',
        id: 'prompt-engineering'
    },
    'visual': {
        title: 'Generative AI for Visuals',
        text: 'Your imagination deserves to be seen. This course will free your inner artist, allowing you to generate breathtaking visuals in minutes. You won\'t just create art; you\'ll become an architect of new worlds.',
        id: 'generative-visuals'
    },
    'automation': {
        title: 'AI-Powered Automation & Workflow Design',
        text: 'You\'re not here to work harder; you\'re here to work smarter. This course is for the visionary who sees automation not as a tool, but as a path to true freedom. You\'ll build systems that work tirelessly for you.',
        id: 'ai-automation'
    },
    'coding': {
        title: 'Vibe Coding: The Future of Software Development',
        text: 'You are a builder who wants to create with a new kind of magic. This course merges human creativity with AI power, teaching you to craft applications that are not just functional, but truly intelligent and alive.',
        id: 'vibe-coding'
    },
    'engineering': {
        title: 'Certified AI Engineering Professional',
        text: 'This is your destiny. This masterclass is for those who refuse to settle for anything less than a leadership role in the AI revolution. You will become a certified AI Engineer, ready for the most in-demand careers on the planet.',
        id: 'ai-engineering-pro'
    },
    'monetization': {
        title: 'AI Monetization & Business Blueprint',
        text: 'Your skills are a goldmine waiting to be tapped. This course is your blueprint for turning your AI expertise into a thriving business or a new income stream. You won\'t just learn; you\'ll earn.',
        id: 'monetization-blueprint'
    }
};


const LearningQuiz: React.FC = () => {
    const [step, setStep] = useState(1);
    const [scores, setScores] = useState({
        basics: 0, prompt: 0, visual: 0, automation: 0, coding: 0, engineering: 0, monetization: 0
    });
    const [result, setResult] = useState<{ title: string; text: string; id: string; } | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    const handleAnswer = (points: string, e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.currentTarget;
        target.classList.add('selected');

        setTimeout(() => {
            const pointArray = points.split(',');
            const newScores = { ...scores };
            pointArray.forEach(p => {
                const trimmedP = p.trim() as keyof typeof scores;
                if (newScores.hasOwnProperty(trimmedP)) {
                    newScores[trimmedP]++;
                }
            });
            setScores(newScores);

            if (step < 3) {
                setStep(step + 1);
            } else {
                setStep(4); // Move to thinking step
                setIsThinking(true);
                setTimeout(() => {
                    calculateResult(newScores);
                    setIsThinking(false);
                }, 1500);
            }
        }, 300);
    };

    const calculateResult = (finalScores: typeof scores) => {
        let maxScore = -1;
        let recommendedCourse: keyof typeof scores = 'basics';

        for (const course of Object.keys(finalScores) as (keyof typeof scores)[]) {
            if (finalScores[course] > maxScore) {
                maxScore = finalScores[course];
                recommendedCourse = course;
            }
        }
        
        if (finalScores['engineering'] === maxScore && maxScore > 0) recommendedCourse = 'engineering';
        else if (finalScores['automation'] === maxScore && maxScore > 0) recommendedCourse = 'automation';
        else if (finalScores['coding'] === maxScore && maxScore > 0) recommendedCourse = 'coding';
        
        setResult(recommendations[recommendedCourse]);
    };
    
    const restartQuiz = () => {
        setStep(1);
        setScores({ basics: 0, prompt: 0, visual: 0, automation: 0, coding: 0, engineering: 0, monetization: 0 });
        setResult(null);
    };
    
    const handleScrollToCourse = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const courseElement = document.getElementById(id);
        if (courseElement) {
            courseElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    const Option: React.FC<{points: string, text: string}> = ({ points, text }) => (
        <div onClick={(e) => handleAnswer(points, e)} className="quiz-option">
            <p className="option-title">{text}</p>
        </div>
    );

    return (
        <section className="py-20 text-center">
            <h2 className="text-4xl font-bold mb-8 accent-gradient-text glow-text">✨ Uncover Your AI Destiny ✨</h2>
            <div id="quiz-container" className="quiz-body max-w-3xl mx-auto">
                {step === 1 && (
                    <div id="step-1" className="quiz-step">
                        <p className="quiz-question">What's the one tedious chore you dream of an AI doing for you?</p>
                        <div className="flex flex-col space-y-4">
                            <Option points="automation" text="Managing my entire business while I sleep." />
                            <Option points="prompt" text="Crafting the perfect email or creative brief." />
                            <Option points="visual" text="Visualizing my wildest dreams with stunning images." />
                            <Option points="coding" text="Building a functioning app from a simple idea." />
                            <Option points="basics" text="I just want to understand what's possible first." />
                        </div>
                    </div>
                )}
                {step === 2 && (
                    <div id="step-2" className="quiz-step">
                        <p className="quiz-question">What's your vision for the next five years of your career?</p>
                        <div className="flex flex-col space-y-4">
                             <Option points="automation" text="Building and selling automated business solutions." />
                             <Option points="engineering" text="Leading a team of AI innovators at a top company." />
                             <Option points="visual" text="Being a renowned digital artist or content creator." />
                             <Option points="coding" text="Launching a series of my own successful applications." />
                             <Option points="basics" text="Finding a new path where my passion and skills align." />
                        </div>
                    </div>
                )}
                {step === 3 && (
                    <div id="step-3" className="quiz-step">
                        <p className="quiz-question">Which AI power would you most like to wield?</p>
                        <div className="flex flex-col space-y-4">
                            <Option points="prompt" text="The ability to command any model to obey my will." />
                            <Option points="visual" text="The power to bring any imaginary world to life instantly." />
                            <Option points="engineering" text="The genius to build a solution no one else has." />
                            <Option points="coding" text="The skill to create complex software with ease." />
                            <Option points="monetization" text="The insight to create an entirely new stream of income." />
                        </div>
                    </div>
                )}
                {step === 4 && (
                    <>
                        {isThinking && (
                            <div className="typing-indicator" aria-label="AI is crafting your path">
                                <span></span><span></span><span></span>
                            </div>
                        )}
                        {result && !isThinking && (
                            <div id="result">
                                <h3 className="text-3xl font-bold mb-4">Your Personalized Course Recommendation:</h3>
                                <div id="recommendation-content" className="text-left p-6 bg-gray-800 rounded-lg">
                                    <h3 className="text-xl font-bold mb-2">{result.title}</h3>
                                    <p className="text-gray-300">{result.text}</p>
                                    <a href={`#${result.id}`} onClick={(e) => handleScrollToCourse(e, result.id)} className="inline-block cta-button mt-6">
                                        View Course & Enroll
                                    </a>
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

export default LearningQuiz;