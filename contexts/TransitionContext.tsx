import React, { createContext, useState, useCallback, useContext } from 'react';

interface TransitionContextType {
    isTransitioning: boolean;
    playTransition: () => void;
}

const defaultState: TransitionContextType = {
    isTransitioning: false,
    playTransition: () => {},
};

export const TransitionContext = createContext<TransitionContextType>(defaultState);

export const useTransition = () => useContext(TransitionContext);

export const TransitionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isTransitioning, setIsTransitioning] = useState(false);

    const playTransition = useCallback(() => {
        if (!isTransitioning) {
            setIsTransitioning(true);
            setTimeout(() => {
                setIsTransitioning(false);
            }, 1500); // Animation duration + buffer
        }
    }, [isTransitioning]);
    
    const value = { isTransitioning, playTransition };

    return (
        <TransitionContext.Provider value={value}>
            {children}
        </TransitionContext.Provider>
    );
};
