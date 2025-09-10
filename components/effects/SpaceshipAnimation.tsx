import React from 'react';

/**
 * A page transition animation featuring a radial "Deep Build" gradient glow.
 * It expands to cover the screen during navigation and then contracts to reveal the new page.
 */
export const SpaceshipAnimation: React.FC<{ isActive: boolean }> = ({ isActive }) => {
    // The component's display is controlled by the parent via the isActive prop.
    // CSS animations handle the visual transition.
    if (!isActive) return null;

    return (
        <div id="page-transition-overlay" className="page-transition-active">
            <div className="transition-glow-effect"></div>
        </div>
    );
};
