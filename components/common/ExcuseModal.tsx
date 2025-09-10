import React, { useEffect } from 'react';

interface ExcuseModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const socialLinks = {
    instagram: 'https://instagram.com/deepbuild_',
    facebook: 'https://www.facebook.com/profile.php?id=61580352932674',
    linkedin: 'https://www.linkedin.com/company/deep-build/',
    twitter: 'https://x.com/deepbuild_'
};

const ExcuseModal: React.FC<ExcuseModalProps> = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') {
             onClose();
           }
        };
        window.addEventListener('keydown', handleEsc);

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">&times;</button>
                <h2 id="modal-title" className="text-3xl font-bold mb-4 accent-gradient-text">A Quick Note from Our Team</h2>
                <p className="modal-text">
                    We're humbled by the incredible volume of inquiries and are currently upgrading our systems, including WhatsApp support, to better serve our growing community of innovators. We sincerely apologize for any inconvenience.
                </p>
                <p className="modal-text">
                    For an immediate response, please connect with us on one of our active channels below. We're ready and excited to chat with you!
                </p>
                <div className="modal-links">
                    <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="cta-button home-cta-pink">Instagram</a>
                    <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="cta-button home-cta-blue">Facebook</a>
                    <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="cta-button" style={{'--accent-1': '#0a66c2', '--accent-2': '#0077b5'} as React.CSSProperties}>LinkedIn</a>
                    <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="cta-button" style={{'--accent-1': '#1da1f2', '--accent-2': '#1a91da'} as React.CSSProperties}>Twitter / X</a>
                </div>
            </div>
        </div>
    );
};

export default ExcuseModal;
