// Duotone icon from the Figma set (public/images/common/stat-icons), painted
// in the current text colour instead of white, so it can sit on a light
// background with no circle behind it. The SVG is used as a mask, so its
// 40% layer stays semi-transparent. Set the colour with a text-* class and
// the size with size-* in className.
//
// soft: fades the 40% layer to about 10% (the solid part stays solid). Used
// for dark icons, where the 40% layer otherwise reads as a heavy grey.
const SOFT_FILTER_ID = "color-icon-soft";

export default function ColorIcon({
  src,
  className = "",
  soft = false,
  style,
}) {
  const icon = (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat] ${soft ? "size-full" : className}`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        ...(soft ? null : style),
      }}
    />
  );

  if (!soft) return icon;

  // The filter has to sit on a wrapper: CSS applies an element's own filter
  // before its mask, so it would never see the icon's 40% layer.
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 ${className}`}
      style={{ ...style, filter: `url(#${SOFT_FILTER_ID})` }}
    >
      <svg width="0" height="0" className="absolute" focusable="false">
        <filter id={SOFT_FILTER_ID} colorInterpolationFilters="sRGB">
          {/* alpha ^ 2.5: 1 stays 1, 0.4 drops to about 0.1. */}
          <feComponentTransfer>
            <feFuncA type="gamma" amplitude="1" exponent="2.5" offset="0" />
          </feComponentTransfer>
        </filter>
      </svg>
      {icon}
    </span>
  );
}
