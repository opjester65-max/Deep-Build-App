import React, { useState } from 'react';

const logoSrc = "deepbuildlogo.jpg";
const affiliateFormLink = "https://forms.gle/ZXXTjvqEnQhrcbVK6";

const valueProps = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
            </svg>
        ),
        title: 'High-Converting Offers',
        description: 'Promote DeepBuild’s premium services and courses with proven, in-demand market appeal.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0 0 20.25 18V6A2.25 2.25 0 0 0 18 3.75H6A2.25 2.25 0 0 0 3.75 6v12A2.25 2.25 0 0 0 6 20.25Z" />
            </svg>
        ),
        title: 'Transparent Tracking',
        description: 'Access real-time analytics on clicks, leads, and commissions in your dedicated partner dashboard.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75-.75v-.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V6.75" />
            </svg>
        ),
        title: 'Fast Payouts',
        description: 'Receive reliable monthly payments exclusively via cryptocurrency, transferred securely after confirmation once you hit the $50 threshold.'
    },
    {
        icon: (
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a14.96 14.96 0 0 0-5.84-2.56m0 0a14.96 14.96 0 0 1-5.84 2.56m5.84-2.56V4.72a6 6 0 0 1 5.84 7.38v5.84a6 6 0 0 1-5.84-7.38Z" />
            </svg>
        ),
        title: 'Premium Assets',
        description: 'Utilize our library of on-brand creatives, copy, and templates ready to launch and convert.'
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 mb-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
            </svg>
        ),
        title: 'Dedicated Support',
        description: 'Get priority help with your campaigns, tracking links, and optimization strategies from our team.'
    }
];

const faqData = [
    {
        question: "Who is eligible to join the affiliate program?",
        answer: "Creators, agencies, founders, educators, and communities aligned with AI, technology, marketing, or business growth are welcome to apply. We look for partners who share our commitment to quality and innovation."
    },
    {
        question: "How are referrals tracked?",
        answer: "We use unique affiliate links with a 90-day cookie duration. This means if a user clicks your link and makes a qualified purchase within 90 days, you get credited for the sale. All analytics are available in your partner dashboard."
    },
    {
        question: "Can I refer my own clients directly?",
        answer: "Absolutely. For direct client referrals, you can request a custom tracking link or submit the lead through a dedicated form in your partner portal to ensure proper attribution."
    },
    {
        question: "What activities are not permitted?",
        answer: "To maintain the integrity of the program, we prohibit self-referrals, bidding on 'DeepBuild' branded keywords in paid search, sending unsolicited spam, or making deceptive or misleading claims about our products and services."
    }
];

const FAQItem: React.FC<{ question: string; answer: string; }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="faq-item">
            <h2>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="faq-question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${question.replace(/\s/g, '-')}`}
                >
                    <span>{question}</span>
                    <svg className="faq-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                </button>
            </h2>
            <div
                id={`faq-answer-${question.replace(/\s/g, '-')}`}
                className="faq-answer"
                style={{ maxHeight: isOpen ? '200px' : '0' }}
            >
                <p>{answer}</p>
            </div>
        </div>
    );
};

const AffiliatePage: React.FC = () => {
    
    const handleScrollToDetails = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.getElementById('program-details')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <header className="text-center py-20 mt-16">
                <img src={logoSrc} alt="Deep Build Logo" className="mx-auto mb-6 w-32 h-32 object-contain" />
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mt-4 deep-build-title">
                    <span className="master-gradient-text">Partner</span>
                    <span className="accent-gradient-text ml-2">& Earn</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mt-4 mb-8">
                    Turn your influence into income by promoting DeepBuild’s industry-leading AI courses and services. Join a premium network that rewards you for championing AI transformation.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a href={affiliateFormLink} target="_blank" rel="noopener noreferrer" className="cta-button cta-button-glow">
                        Apply as an Affiliate
                    </a>
                    <a href="#program-details" onClick={handleScrollToDetails} className="font-semibold text-gray-300 hover:text-white transition-colors">
                        View Program Guide
                    </a>
                </div>
            </header>

            <section className="py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8 max-w-7xl mx-auto text-center">
                    {valueProps.map((prop, index) => (
                        <div key={index} className="p-6 bg-gray-900 rounded-xl border border-gray-800">
                            <div className="accent-gradient-text inline-block">{prop.icon}</div>
                            <h3 className="text-xl font-bold mb-2">{prop.title}</h3>
                            <p className="text-gray-400 text-sm">{prop.description}</p>
                        </div>
                    ))}
                </div>
            </section>
            
            <section id="program-details" className="py-20">
                 <div className="translucent-content-box text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text glow-text">Program at a Glance</h2>
                    <p className="text-lg text-gray-300 mb-12">Key terms for a simple, transparent, and rewarding partnership.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                        <div className="p-6 bg-tertiary rounded-lg border border-primary">
                            <h3 className="text-2xl font-bold mb-2 text-violet-400">Commission Rates</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-300">
                                <li><strong className="text-white">10%</strong> on all course sales.</li>
                                <li><strong className="text-white">10%</strong> on service projects or first invoices.</li>
                                <li><strong className="text-white">10%</strong> on the first 3 months of any subscription.</li>
                            </ul>
                        </div>
                        <div className="p-6 bg-tertiary rounded-lg border border-primary">
                            <h3 className="text-2xl font-bold mb-2 text-blue-400">Payouts & Tracking</h3>
                            <ul className="list-disc list-inside space-y-2 text-gray-300">
                                <li><strong className="text-white">90-Day</strong> attribution cookie.</li>
                                <li><strong className="text-white">$50 USD</strong> minimum payout threshold.</li>
                                <li><strong className="text-white">Monthly payouts</strong> (Net-15) exclusively via cryptocurrency after confirmation.</li>
                            </ul>
                        </div>
                    </div>
                     <p className="mt-8 text-sm text-gray-500">Global referrals are accepted. Affiliates must use clear promotional disclosures. Self-referrals and fraudulent activity are strictly prohibited.</p>
                </div>
            </section>

            <section className="py-20 max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12 accent-gradient-text glow-text">How It Works</h2>
                <div className="grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center w-24 h-24 rounded-full bg-tertiary border-2 border-violet-500 mb-4">
                            <span className="text-4xl font-black accent-gradient-text">1</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Apply</h3>
                        <p className="text-gray-400">Share your profile and channels. Get approved for your unique referral links and dashboard access.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center w-24 h-24 rounded-full bg-tertiary border-2 border-blue-500 mb-4">
                             <span className="text-4xl font-black accent-gradient-text">2</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Promote</h3>
                        <p className="text-gray-400">Use our pre-built assets—banners, social posts, and email swipes—with tracked links.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="flex items-center justify-center w-24 h-24 rounded-full bg-tertiary border-2 border-pink-500 mb-4">
                           <span className="text-4xl font-black accent-gradient-text">3</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Earn</h3>
                        <p className="text-gray-400">Earn a 10% commission on every qualified sale and get paid monthly for your impact.</p>
                    </div>
                </div>
            </section>
            
            <section className="py-20 text-center">
                <div className="max-w-4xl mx-auto p-8 md:p-12 rounded-lg guarantee-card">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 accent-gradient-text">
                        “DeepBuild made it simple—great assets, fast payouts, and offers my audience loves.”
                    </h2>
                    <p className="text-lg text-gray-300">- An Early Partner</p>
                </div>
            </section>

            <section className="py-20 max-w-4xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12 accent-gradient-text glow-text">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqData.map((faq, index) => (
                        <FAQItem key={index} question={faq.question} answer={faq.answer} />
                    ))}
                </div>
            </section>

            <section className="py-20">
                <div className="bg-gray-900 bg-opacity-80 p-12 rounded-2xl border-purple-500 text-center max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 accent-gradient-text">
                        Ready to Partner with DeepBuild?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Join us in our mission to empower businesses and creators with AI. Apply today and start turning your influence into a rewarding income stream.
                    </p>
                    <a href={affiliateFormLink} target="_blank" rel="noopener noreferrer" className="cta-button pulse-animation">
                        Apply as an Affiliate
                    </a>
                </div>
            </section>
        </div>
    );
};

export default AffiliatePage;