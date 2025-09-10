import React, { useState, useEffect, useRef } from 'react';
import { useInView } from '../../hooks/useInView';

interface CountingNumberProps {
    endValue: number;
    duration?: number;
}

// Easing function for a smooth animation
const easeOutCubic = (t: number): number => (--t) * t * t + 1;

const CountingNumber: React.FC<CountingNumberProps> = ({ endValue, duration = 2000 }) => {
    const [count, setCount] = useState(0);
    const [ref, inView] = useInView<HTMLSpanElement>({
        threshold: 0.1,
    });
    const animationFrameId = useRef<number | null>(null);

    useEffect(() => {
        if (inView) {
            let startTime: number | null = null;

            const animate = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = timestamp - startTime;
                const percentage = Math.min(progress / duration, 1);
                
                const easedProgress = easeOutCubic(percentage);
                const currentValue = easedProgress * endValue;
                
                setCount(currentValue);

                if (progress < duration) {
                    animationFrameId.current = requestAnimationFrame(animate);
                } else {
                    setCount(endValue); // Ensure it ends on the exact value
                }
            };

            animationFrameId.current = requestAnimationFrame(animate);
        }

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, [inView, endValue, duration]);

    const isFloat = !Number.isInteger(endValue);

    return <span ref={ref}>{isFloat ? count.toFixed(1) : Math.floor(count)}</span>;
};

export default CountingNumber;