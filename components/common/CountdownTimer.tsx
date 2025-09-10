import React, { useState, useEffect } from 'react';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

// Set a target date once when the component first loads
const targetDate = new Date();
targetDate.setDate(targetDate.getDate() + 7);
targetDate.setHours(23, 59, 59, 0); // End of the 7th day

const CountdownTimer: React.FC = () => {
    const calculateTimeLeft = (): TimeLeft => {
        const difference = +targetDate - +new Date();
        let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatNumber = (num: number) => num.toString().padStart(2, '0');

    return (
        <div className="countdown-timer">
            <div className="countdown-box">
                <div className="number accent-gradient-text">{formatNumber(timeLeft.days)}</div>
                <div className="label">Days</div>
            </div>
            <div className="countdown-box">
                <div className="number accent-gradient-text">{formatNumber(timeLeft.hours)}</div>
                <div className="label">Hours</div>
            </div>
            <div className="countdown-box">
                <div className="number accent-gradient-text">{formatNumber(timeLeft.minutes)}</div>
                <div className="label">Minutes</div>
            </div>
            <div className="countdown-box">
                <div className="number accent-gradient-text">{formatNumber(timeLeft.seconds)}</div>
                <div className="label">Seconds</div>
            </div>
        </div>
    );
};

export default CountdownTimer;
