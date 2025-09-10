import React, { useState } from 'react';

const recommendations: { [key: string]: { title: string; text: string; id: string; } } = {
    operations: {
        title: "AI Workflow Builder",
        text: "Your business is leaking profit through repetitive tasks. Our AI Workflow Builder will engineer automated systems to slash manual hours, reduce costs, and free your team to focus on revenue.",
        id: "ai-workflow-builder"
    },
    visuals: {
        title: "AI Visual Studio",
        text: "You need studio-quality visuals without the studio price tag. Our AI Visual Studio generates on-brand product renders, model shots, and campaign assets at the speed of your calendar, not a crew's.",
        id: "ai-visual-studio"
    },
    analytics: {
        title: "AI Data Decoder",
        text: "Guesswork is expensive. Our AI Data Decoder connects your scattered data sources, surfaces critical trends, and delivers the forecasts you need to make winning decisions with confidence.",
        id: "ai-data-decoder"
    },
    strategy: {
        title: "AI Growth Blueprint",
        text: "Tools without a strategy create noise, not value. We'll craft a practical AI roadmap tied directly to your P&L, prioritizing high-impact initiatives that build momentum and secure your market position.",
        id: "ai-growth-blueprint"
    },
    _default: {
        title: "AI Success Coach",
        text: "Your goals are unique. Let's start with a personalized consultation to design the perfect AI solution. Our AI Success Coach service is the ideal first step to building your competitive advantage.",
        id: "ai-success-coach"
    }
};

const ServicesQuiz: React.FC = () => {
    const [step, setStep] = useState(1);
    const [scores, setScores] = useState({ operations: 0, visuals: 0, analytics: 0, strategy: 0 });
    const [result, setResult] = useState<{ title: string; text: string; id: string; } | null>(null);
    const [isThinking, setIsThinking] = useState(false);

    const handleAnswer = (points: string) => {
        setTimeout(() => {
            const newScores = { ...scores };
            points.split(',').forEach(p => {
                const key = p.trim() as keyof typeof scores;
                if (newScores.hasOwnProperty(key)) newScores[key]++;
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
        let maxScore = 0;
        let recommendedCategory: keyof typeof scores | '_default' = '_default';
        for (const category of Object.keys(finalScores) as (keyof typeof scores)[]) {
            if (finalScores[category] > maxScore) {
                maxScore = finalScores[category];
                recommendedCategory = category;
            }
        }
        setResult(recommendations[recommendedCategory]);
    };

    const restartQuiz = () => {
        setStep(1);
        setScores({ operations: 0, visuals: 0, analytics: 0, strategy: 0 });
        setResult(null);
    };

    const handleScrollToService = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const OptionButton: React.FC<{ points: string; title: string; subtitle: string; }> = ({ points, title, subtitle }) => (
        <div className="quiz-option" onClick={(e) => {
            (e.currentTarget as HTMLDivElement).classList.add('selected');
            handleAnswer(points);
        }}>
            <p className="option-title">{title}</p>
            <p className="option-subtitle">{subtitle}</p>
        </div>
    );
    
    return (
        <section className="py-16 md:py-24 max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold accent-gradient-text glow-text mb-4">✨ Reveal Your AI Breakthrough ✨</h2>
            <p className="text-md md:text-lg text-gray-300 mb-8">Take this quick quiz to get a personalized recommendation for your business.</p>
            <div className="quiz-body">
                {step === 1 && (
                    <div className="space-y-4">
                        <p className="quiz-question">1. What's the biggest bottleneck holding back your business?</p>
                        <OptionButton points="operations,analytics" title="Manual processes eating time" subtitle="Repetitive tasks that could be automated." />
                        <OptionButton points="strategy,visuals" title="Outdated customer interactions" subtitle="Struggling to provide 24/7 support or engaging content." />
                        <OptionButton points="analytics,strategy" title="Lack of data-driven decisions" subtitle="Making choices based on guesswork, not insights." />
                    </div>
                )}
                {step === 2 && (
                    <div className="space-y-4">
                        <p className="quiz-question">2. What's your dream AI outcome?</p>
                        <OptionButton points="operations" title="Automate everything and sleep easy" subtitle="A business that runs on its own." />
                        <OptionButton points="visuals" title="Create stunning visuals that captivate" subtitle="Capturing audience attention with unique media." />
                        <OptionButton points="analytics,strategy" title="Gain insights that predict success" subtitle="Knowing what the market will do next." />
                    </div>
                )}
                {step === 3 && (
                    <div className="space-y-4">
                        <p className="quiz-question">3. Which superpower would transform your world?</p>
                        <OptionButton points="operations" title="Command workflows that run autonomously" subtitle="No more manual data entry or scheduling." />
                        <OptionButton points="visuals" title="Generate media that rivals pros at a fraction of the cost" subtitle="High-quality content without the high price tag." />
                        <OptionButton points="strategy,analytics" title="Craft strategies that outsmart competitors" subtitle="Knowing what to do before they do." />
                    </div>
                )}
                {step === 4 && (
                    <>
                        {isThinking && (
                            <div className="typing-indicator" aria-label="AI is building your blueprint">
                                <span></span><span></span><span></span>
                            </div>
                        )}
                        {result && !isThinking && (
                             <div className="quiz-result-card p-8 rounded-2xl">
                                <h3 className="text-2xl md:text-3xl font-bold mb-4">Your Personalized AI Service Blueprint:</h3>
                                <h4 className="text-xl md:text-2xl font-bold accent-gradient-text mb-4">{result.title}</h4>
                                <p className="text-gray-300 text-lg mb-6">{result.text}</p>
                                <a href={`#${result.id}`} onClick={(e) => handleScrollToService(e, result.id)} className="cta-button">
                                    Explore This Solution
                                </a>
                                <button onClick={restartQuiz} className="mt-8 bg-[var(--bg-tertiary)] font-semibold py-3 px-8 rounded-full hover:bg-[var(--border-primary)] transition-colors">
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

export default ServicesQuiz;