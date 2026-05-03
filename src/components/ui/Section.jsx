/**
 * Section.jsx
 * Semantic section wrapper with consistent vertical rhythm.
 *
 * Props:
 * - children   : React nodes
 * - className  : extra Tailwind classes (optional)
 * - id         : HTML id attribute (optional)
 * - compact    : boolean — reduce vertical padding
 */
const Section = ({ children, className = '', id, compact = false }) => {
  const padding = compact ? 'py-16 lg:py-20' : 'py-24 lg:py-36';

  return (
    <section id={id} className={`relative w-full bg-black ${padding} ${className}`}>
      {children}
    </section>
  );
};

export default Section;