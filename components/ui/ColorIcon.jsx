// Duotone icon from the Figma set (public/images/common/stat-icons), painted
// in the current text colour instead of white, so it can sit on a light
// background with no circle behind it. The SVG is used as a mask, so its
// 40% layer stays semi-transparent. Set the colour with a text-* class and
// the size with size-* in className.
export default function ColorIcon({ src, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat] ${className}`}
      style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }}
    />
  );
}
