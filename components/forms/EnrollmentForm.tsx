import React, { useState, useEffect } from 'react';

interface EnrollmentFormProps {
    courseName: string;
    onClose: () => void;
}

interface FormData {
    name: string;
    email: string;
    phone: string;
    location: string;
    course: string;
    skillLevel: string;
    careerVision: string;
    enroll: string;
    questions: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    location?: string;
    course?: string;
    skillLevel?: string;
    careerVision?: string;
    enroll?: string;
}

const EnrollmentForm: React.FC<EnrollmentFormProps> = ({ courseName, onClose }) => {
    const initialFormData: FormData = {
        name: '',
        email: '',
        phone: '',
        location: '',
        course: courseName,
        skillLevel: '',
        careerVision: '',
        enroll: '',
        questions: '',
    };

    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        // Disable body scroll when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);
    
    const validate = (): FormErrors => {
        const newErrors: FormErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Full Name is required.';
        if (!formData.email.trim()) {
            newErrors.email = 'Email Address is required.';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email address is invalid.';
        }
        if (!formData.location.trim()) newErrors.location = 'Location is required.';
        if (!formData.course) newErrors.course = 'Please select a course.';
        if (!formData.skillLevel) newErrors.skillLevel = 'Please select your skill level.';
        if (!formData.careerVision) newErrors.careerVision = 'Please select your career vision.';
        if (!formData.enroll) newErrors.enroll = 'Please select your enrollment decision.';
        
        return newErrors;
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);
        setSubmissionError('');
        
        if (Object.keys(validationErrors).length === 0) {
            setIsSubmitting(true);
            const googleFormUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScP7qZ-9f4v3B6n8WJ3yX-qZ-Q4v-c3B5Z4r-g1h2KjL5oP6A/formResponse';
            const formDataToSubmit = new FormData();

            // Mapping state to Google Form entry IDs
            formDataToSubmit.append('entry.198308528', formData.name);
            formDataToSubmit.append('entry.1748983281', formData.email);
            formDataToSubmit.append('entry.1481549495', formData.phone);
            formDataToSubmit.append('entry.1929015941', formData.location);
            formDataToSubmit.append('entry.1849181165', formData.course);
            formDataToSubmit.append('entry.1102927237', formData.skillLevel);
            formDataToSubmit.append('entry.1169389745', formData.careerVision);
            formDataToSubmit.append('entry.31885542', formData.enroll);
            formDataToSubmit.append('entry.1081555621', formData.questions);

            try {
                await fetch(googleFormUrl, {
                    method: 'POST',
                    body: formDataToSubmit,
                    mode: 'no-cors',
                });
                setIsSubmitted(true);
            } catch (error) {
                console.error('Error submitting form to Google Forms:', error);
                setSubmissionError('A network error occurred. Please check your connection and try again.');
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    const courseOptions = [
        "AI Fundamentals",
        "Prompt Engineering Masterclass",
        "Generative AI for Visuals",
        "AI-Powered Automation & Workflow Design",
        "Vibe Coding: The Future of Software Development",
        "Certified AI Engineering Professional",
        "AI Business Strategy & Integration",
        "Specialized AI Tool Mastery",
        "The AI Power-User Accelerator",
        "AI Monetization & Business Blueprint"
    ];

    const inputClasses = "w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-shadow";
    const errorClasses = "text-red-400 text-sm mt-1";

    return (
        <div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 backdrop-blur-sm"
            aria-modal="true"
            role="dialog"
        >
            <div className="relative bg-gray-900 border border-pink-700 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 m-4 masterpiece-card">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl font-bold"
                    aria-label="Close form"
                >
                    &times;
                </button>

                {isSubmitted ? (
                    <div className="text-center py-12">
                        <h2 className="text-4xl font-bold gradient-text mb-4">Thank You!</h2>
                        <p className="text-lg text-gray-300 mb-6">Your journey to AI mastery has begun. We've received your information and will be in touch shortly with the next steps.</p>
                        <button
                            onClick={onClose}
                            className="bg-gradient-to-r from-pink-600 to-orange-500 text-white font-bold py-3 px-8 rounded-full buy-button"
                        >
                            Close
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-8">
                            <h1 className="text-4xl font-bold gradient-text mb-2">Ignite Your AI Legacy</h1>
                            <p className="text-gray-400">Complete this form to enroll and unlock your potential. Let's build your future together!</p>
                        </div>

                        <form onSubmit={handleSubmit} noValidate className="space-y-6">
                            {/* Full Name */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="name">Full Name <span className="text-red-500">*</span></label>
                                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className={inputClasses} required />
                                {errors.name && <p className={errorClasses}>{errors.name}</p>}
                            </div>
                            {/* Email */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="email">Email Address <span className="text-red-500">*</span></label>
                                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses} required />
                                {errors.email && <p className={errorClasses}>{errors.email}</p>}
                            </div>
                             {/* Phone Number */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="phone">Phone Number (Optional)</label>
                                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses} />
                            </div>
                            {/* Location */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="location">Location (Country) <span className="text-red-500">*</span></label>
                                <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className={inputClasses} required />
                                {errors.location && <p className={errorClasses}>{errors.location}</p>}
                            </div>
                            {/* Course */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="course">Course of Interest <span className="text-red-500">*</span></label>
                                <select id="course" name="course" value={formData.course} onChange={handleChange} className={inputClasses} required>
                                    <option value="" disabled>Select a course</option>
                                    {courseOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                </select>
                                {errors.course && <p className={errorClasses}>{errors.course}</p>}
                            </div>
                            {/* Skill Level */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="skillLevel">Current Skill Level <span className="text-red-500">*</span></label>
                                <select id="skillLevel" name="skillLevel" value={formData.skillLevel} onChange={handleChange} className={inputClasses} required>
                                    <option value="" disabled>Select your level</option>
                                    <option value="Beginner">Beginner (No prior experience)</option>
                                    <option value="Intermediate">Intermediate (Some knowledge or use)</option>
                                    <option value="Advanced">Advanced (Professional or deep expertise)</option>
                                </select>
                                {errors.skillLevel && <p className={errorClasses}>{errors.skillLevel}</p>}
                            </div>
                             {/* Career Vision */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="careerVision">Your 5-Year Career Vision <span className="text-red-500">*</span></label>
                                <select id="careerVision" name="careerVision" value={formData.careerVision} onChange={handleChange} className={inputClasses} required>
                                    <option value="" disabled>Select your vision</option>
                                    <option value="Building and selling automated business solutions">Building and selling automated business solutions</option>
                                    <option value="Leading a team of AI innovators at a top company">Leading a team of AI innovators at a top company</option>
                                    <option value="Being a renowned digital artist or content creator">Being a renowned digital artist or content creator</option>
                                    <option value="Launching a series of my own successful applications">Launching a series of my own successful applications</option>
                                    <option value="Finding a new path where my passion and skills align">Finding a new path where my passion and skills align</option>
                                </select>
                                {errors.careerVision && <p className={errorClasses}>{errors.careerVision}</p>}
                            </div>
                            {/* Ready to Enroll */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="enroll">Are You Ready to Enroll? <span className="text-red-500">*</span></label>
                                <select id="enroll" name="enroll" value={formData.enroll} onChange={handleChange} className={inputClasses} required>
                                    <option value="" disabled>Select an option</option>
                                    <option value="Yes">Yes, enroll me now!</option>
                                    <option value="No">I need more information first</option>
                                </select>
                                {errors.enroll && <p className={errorClasses}>{errors.enroll}</p>}
                            </div>
                             {/* Questions */}
                            <div>
                                <label className="block mb-2 font-semibold text-pink-400" htmlFor="questions">Any Questions or Concerns? (Optional)</label>
                                <textarea id="questions" name="questions" value={formData.questions} onChange={handleChange} className={inputClasses} rows={3}></textarea>
                            </div>

                            <div className="pt-4">
                                <button 
                                    type="submit" 
                                    className="w-full bg-gradient-to-r from-pink-600 to-orange-500 text-white font-bold py-3 px-6 rounded-full buy-button disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Submitting...' : 'Submit and Claim Your Future'}
                                </button>
                                {submissionError && <p className="text-red-400 text-sm mt-2 text-center">{submissionError}</p>}
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default EnrollmentForm;