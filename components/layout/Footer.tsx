
import React, { useState } from 'react';
import ExcuseModal from '../common/ExcuseModal';
import InfoModal from '../common/InfoModal';
import { TransitionLink } from './TransitionLink';

const Footer: React.FC = () => {
    const [isExcuseModalOpen, setIsExcuseModalOpen] = useState(false);
    const [modalContent, setModalContent] = useState<{title: string, content: React.ReactNode} | null>(null);

    const handleWhatsAppClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setIsExcuseModalOpen(true);
    };

    const openModal = (type: 'terms' | 'privacy') => {
        if (type === 'terms') {
            setModalContent({
                title: "Terms of Service",
                content: (
                    <>
                        <h3>Our Commitment to a Fair & Creative Partnership</h3>
                        <p>At Deep Build, we believe in fostering a community built on trust, innovation, and mutual respect. Our services are designed to empower you, and our terms reflect that promise.</p>
                        <p className="placeholder-text">
                            We are currently finalizing our comprehensive legal documentation with our counsel to ensure it's both protective and empowering for our users. The full document will be available here shortly. In the meantime, our guiding principles are clear:
                        </p>
                        <ul>
                            <li><strong>Your Creations, Your IP:</strong> You own the intellectual property you create using our tools and services. Our role is to provide the canvas and the paint; the masterpiece is yours.</li>
                            <li><strong>Responsible Use:</strong> We provide powerful tools and expect them to be used ethically and legally. We prohibit any use of our services for malicious, harmful, or illegal activities.</li>
                            <li><strong>Community & Collaboration:</strong> You are a partner in this journey. We are committed to acting in good faith and fostering a positive, innovative community where everyone can thrive.</li>
                        </ul>
                    </>
                )
            });
        } else { // privacy
            setModalContent({
                title: "Privacy Policy",
                content: (
                    <>
                        <h3>Your Trust is Our Foundation</h3>
                        <p>Your privacy is not a line item; it is the bedrock of our relationship with you. We are committed to transparency and protecting the data you entrust to us.</p>
                        <p className="placeholder-text">
                            Our full privacy policy is being meticulously crafted to meet global standards of data protection. Here is a summary of our unwavering commitment to you:
                        </p>
                        <ul>
                            <li><strong>Purposeful Collection:</strong> We collect information you provide (e.g., quiz answers, enrollment details) solely to personalize your experience, improve our services, and communicate effectively with you.</li>
                            <li><strong>We DO NOT Sell Your Data:</strong> This is non-negotiable. Your personal information will never be sold, rented, or shared with third-party marketers. Ever.</li>
                            <li><strong>Robust Security:</strong> We employ state-of-the-art security measures to safeguard your data from unauthorized access, ensuring your information remains confidential and secure.</li>
                            <li><strong>Full Transparency:</strong> You have a right to know how your data is used. We are committed to being fully transparent and providing you with control over your information.</li>
                        </ul>
                    </>
                )
            });
        }
    };
    
    const handleLegalLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, type: 'terms' | 'privacy') => {
        e.preventDefault();
        openModal(type);
    };


    return (
        <>
            <footer className="footer-container">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="footer-grid">
                        {/* Contact Us Column */}
                        <div className="footer-column">
                            <h3 className="footer-title">Contact Us</h3>
                            <ul className="space-y-3">
                                <li><a href="mailto:deepbuildx@gmail.com" className="footer-link-item">deepbuildx@gmail.com</a></li>
                                <li><a href="#" onClick={handleWhatsAppClick} className="footer-link-item">WhatsApp</a></li>
                                <li><a href="https://ig.me/m/deepbuild_" target="_blank" rel="noopener noreferrer" className="footer-link-item">Instagram DM</a></li>
                            </ul>
                        </div>

                        {/* Follow Us Column */}
                        <div className="footer-column">
                            <h3 className="footer-title">Follow Us</h3>
                            <ul className="space-y-3">
                                <li><a href="https://instagram.com/deepbuild_" target="_blank" rel="noopener noreferrer" className="footer-link-item">Instagram</a></li>
                                <li><a href="https://www.facebook.com/profile.php?id=61580352932674" target="_blank" rel="noopener noreferrer" className="footer-link-item">Facebook</a></li>
                                <li><a href="https://www.linkedin.com/company/deep-build/" target="_blank" rel="noopener noreferrer" className="footer-link-item">LinkedIn</a></li>
                                <li><a href="https://x.com/deepbuild_" target="_blank" rel="noopener noreferrer" className="footer-link-item">Twitter / X</a></li>
                            </ul>
                        </div>

                        {/* Company Column */}
                        <div className="footer-column">
                            <h3 className="footer-title">Company</h3>
                            <ul className="space-y-3">
                                <li><TransitionLink to="/affiliates" className="footer-link-item">Affiliate Program</TransitionLink></li>
                            </ul>
                        </div>

                        {/* Legal Column */}
                        <div className="footer-column">
                            <h3 className="footer-title">Legal</h3>
                            <ul className="space-y-3">
                                <li><a href="#/terms" onClick={(e) => handleLegalLinkClick(e, 'terms')} className="footer-link-item">Terms of Service</a></li>
                                <li><a href="#/privacy" onClick={(e) => handleLegalLinkClick(e, 'privacy')} className="footer-link-item">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-divider"></div>

                    <div className="copyright">
                        © 2025 Deep Build Team. All rights reserved.
                    </div>
                </div>
            </footer>
            <ExcuseModal isOpen={isExcuseModalOpen} onClose={() => setIsExcuseModalOpen(false)} />
            {modalContent && (
                <InfoModal 
                    isOpen={!!modalContent} 
                    onClose={() => setModalContent(null)}
                    title={modalContent.title}
                >
                    {modalContent.content}
                </InfoModal>
            )}
        </>
    );
};

export default Footer;