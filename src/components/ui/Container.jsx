/**
 * Container.jsx
 * Reusable layout wrapper with consistent max-width and padding.
 *
 * Props:
 * - children     : React nodes
 * - className    : extra Tailwind classes (optional)
 * - narrow       : boolean — tighter max-width for CTA / text-heavy blocks
 */
const Container = ({ children, className = '', narrow = false }) => {
  const maxWidth = narrow ? 'max-w-4xl' : 'max-w-7xl';

  return (
    <div className={`${maxWidth} mx-auto w-full px-6 lg:px-12 ${className}`}>
      {children}
    </div>
  );
};

export default Container;