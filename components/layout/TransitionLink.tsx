import React from 'react';
import { Link, NavLink, useLocation, useNavigate, LinkProps, NavLinkProps } from 'react-router-dom';
import { useTransition } from '../../contexts/TransitionContext';

// FIX: Use a discriminated union for props to ensure type safety for Link vs NavLink properties.
// This resolves an issue where properties valid only for NavLink (like function children) caused type errors.
type TransitionLinkProps =
    | (LinkProps & { navlink?: false })
    | (NavLinkProps & { navlink: true });

// FIX: Changed component signature from `React.FC` to a plain function, which correctly types props like `children`.
// Refactored to handle props within type-narrowed blocks, ensuring that only valid props are passed to Link or NavLink.
// FIX: Wrapped component in `React.forwardRef` to allow `ref` prop to be passed to the underlying `Link` or `NavLink`.
export const TransitionLink = React.forwardRef<HTMLAnchorElement, TransitionLinkProps>((props, ref) => {
    const { playTransition } = useTransition();
    const navigate = useNavigate();
    const location = useLocation();

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        // First, run the passed-in onClick handler, if any.
        // This is for things like closing a mobile menu.
        if (props.onClick) {
            props.onClick(e);
        }

        // We will always handle the navigation, so prevent default.
        e.preventDefault();

        // If navigating to the same page, just scroll to top
        if (location.pathname === props.to) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        playTransition();
        setTimeout(() => {
            navigate(props.to as string);
        }, 550); // Half of animation duration 1.1s
    };
    
    if (props.navlink) {
        // In this block, props is of type NavLinkProps & { navlink: true }
        const { navlink: _navlink, ...navLinkProps } = props;
        return <NavLink {...navLinkProps} onClick={handleClick} ref={ref} />;
    }

    // In this block, props is of type LinkProps & { navlink?: false }.
    // FIX: The previous cast to `LinkProps` was incorrect as it does not contain the `navlink` property,
    // causing a type error. The `props` type is already correctly narrowed in this branch by the `if`
    // condition, so the cast is not necessary.
    // FIX: The destructured `children` variable is not correctly type-narrowed by TypeScript in this context.
    // `props.children` is used instead as it has the correctly narrowed type. `children` is destructured
    // to `_children` to exclude it from `linkProps` and avoid an unused variable warning.
    // FIX: A TypeScript limitation prevents correct type narrowing for rest parameters on discriminated unions.
    // To work around this, we destructure the problematic props (`className`, `style`) out of the `...rest`
    // object, and then pass them back to the `Link` component. Inside this `else` block, the destructured
    // `className` and `style` can be safely cast to the types that `Link` expects.
    const { navlink: _navlink, children: _children, className, style, ...linkProps } = props;
    // FIX: The `children` prop from `NavLinkProps` can be a function, which is not compatible with `Link`.
    // Even with the discriminated union, TypeScript does not narrow the type of `props.children` correctly
    // in this branch. Casting to `React.ReactNode` is safe because we know `children` will not be a
    // function when `navlink` is not true.
    return (
      <Link 
        {...linkProps} 
        className={className as string}
        style={style as React.CSSProperties}
        onClick={handleClick}
        ref={ref}
      >
        {props.children as React.ReactNode}
      </Link>
    );
});

TransitionLink.displayName = 'TransitionLink';