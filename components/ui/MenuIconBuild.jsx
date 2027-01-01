"use client";

import { useEffect, useState } from "react";

// Mega menu icons drawn inline, so each part can animate on its own: the icon
// builds itself when the panel opens (classes in globals.css).
//
// MenuIconBuild: the four Services group icons, choreographed by hand. Same
// shapes as the SVG files in public/images/home.
// BuildIcon: every other menu icon. It loads the SVG file and gives each
// shape a move from what it is, so new icons animate with no extra work.
const ICONS = {
  // Back window drops in, front window grows, the hill rises, the sun pops.
  "/images/home/web-ecommerce-icon.svg": {
    viewBox: "0 0 49 46",
    parts: (
      <>
        <path
          className="menu-build-drop"
          style={{ "--part": 0 }}
          d="M13.3606 8.21562C13.3606 3.67825 17.0389 0 21.5763 0H40.4038C44.9411 0 48.6194 3.67826 48.6194 8.21563V24.2616C48.6194 28.799 44.9411 32.4772 40.4038 32.4772H21.5763C17.0389 32.4772 13.3606 28.799 13.3606 24.2616V8.21562Z"
          fill="black"
          fillOpacity="0.2"
        />
        <path
          className="menu-build-grow"
          style={{ "--part": 1 }}
          d="M0 15.3054C0 10.768 3.67826 7.08978 8.21563 7.08978H33.314C37.8513 7.08978 41.5296 10.768 41.5296 15.3054V37.1275C41.5296 41.6649 37.8513 45.3431 33.314 45.3431H8.21563C3.67826 45.3431 0 41.6649 0 37.1275V15.3054Z"
          fill="black"
        />
        <path
          className="menu-build-rise"
          style={{ "--part": 2 }}
          d="M15.0882 23.2473L8.82452 30.2557C6.93216 32.373 8.43503 35.7318 11.2748 35.7318H30.2757C33.1122 35.7318 34.6163 32.3798 32.7307 30.2609L30.0582 27.2579C28.8898 25.9449 26.85 25.907 25.6336 27.1756L24.4025 28.4594C24.1706 28.7012 23.7779 28.6801 23.5734 28.4147L19.7202 23.4157C18.5691 21.9224 16.3446 21.8415 15.0882 23.2473Z"
          fill="white"
        />
        <path
          className="menu-build-grow"
          style={{ "--part": 3 }}
          d="M32.6405 20.5426C32.6405 22.6642 30.9207 24.384 28.7991 24.384C26.6775 24.384 24.9577 22.6642 24.9577 20.5426C24.9577 18.421 26.6775 16.7011 28.7991 16.7011C30.9207 16.7011 32.6405 18.421 32.6405 20.5426Z"
          fill="white"
        />
      </>
    ),
  },

  // Bars grow up one after another, then the arrow swings up.
  "/images/home/growth-performance-icon.svg": {
    viewBox: "0 0 40 45",
    parts: (
      <>
        <rect
          className="menu-build-rise"
          style={{ "--part": 0 }}
          x="0.339844"
          y="30.7341"
          width="10.8725"
          height="13.5435"
          rx="5.43623"
          fill="black"
        />
        <rect
          className="menu-build-rise"
          style={{ "--part": 1 }}
          x="13.9971"
          y="23.4456"
          width="10.9947"
          height="20.8319"
          rx="5.49735"
          fill="black"
        />
        <rect
          className="menu-build-rise"
          style={{ "--part": 2 }}
          x="28.1982"
          y="17.1631"
          width="11.6678"
          height="27.1145"
          rx="5.83389"
          fill="black"
        />
        <path
          className="menu-build-swing"
          style={{ "--part": 3 }}
          d="M23.9798 5.60732L26.7154 8.13325C19.0568 18.2231 7.50791 21.5293 1.46866 22.0777C0.65246 22.1518 0 22.8179 0 23.6374C0 24.4697 0.677212 25.1458 1.50915 25.1201C17.9154 24.6136 29.5059 16.8939 33.3321 12.9834L35.1874 14.442C36.8303 15.7336 39.2454 14.6229 39.3341 12.5349L39.7431 2.89982C39.8085 1.35964 38.5098 0.110332 36.9733 0.235314L25.5115 1.16765C23.2851 1.34875 22.3387 4.092 23.9798 5.60732Z"
          fill="black"
          fillOpacity="0.2"
        />
      </>
    ),
  },

  // The pale circle grows, the tag swings in, the star spins in, the hole pops.
  "/images/home/brand-experience-icon.svg": {
    viewBox: "0 0 50 50",
    parts: (
      <>
        <circle
          className="menu-build-grow"
          style={{ "--part": 0 }}
          cx="37.9654"
          cy="11.1089"
          r="11.1089"
          fill="black"
          fillOpacity="0.2"
        />
        <path
          className="menu-build-swing"
          style={{ "--part": 1 }}
          d="M19.0358 8.70351L5.66147 22.3496C2.51055 25.5646 2.49348 30.7043 5.62298 33.9401L14.9065 43.539C18.1568 46.8997 23.539 46.9175 26.8114 43.5784L39.9094 30.2136C41.6654 28.4218 42.649 26.013 42.649 23.5042V15.0936C42.649 9.97601 38.5004 5.82739 33.3828 5.82739H25.8817C23.306 5.82739 20.8387 6.86397 19.0358 8.70351Z"
          fill="black"
        />
        <path
          className="menu-build-turn"
          style={{ "--part": 2 }}
          d="M18.8935 21.8647C19.6587 19.5096 22.9904 19.5096 23.7556 21.8647L24.3257 23.6193H26.1706C28.6469 23.6193 29.6765 26.788 27.6731 28.2435L26.1806 29.3279L26.7507 31.0825C27.5159 33.4375 24.8204 35.3959 22.8171 33.9404L21.3246 32.856L19.832 33.9404C17.8287 35.3959 15.1332 33.4375 15.8984 31.0825L16.4685 29.3279L14.976 28.2435C12.9727 26.788 14.0022 23.6193 16.4785 23.6193H18.3234L18.8935 21.8647Z"
          fill="white"
        />
        <circle
          className="menu-build-grow"
          style={{ "--part": 3 }}
          cx="33.8668"
          cy="15.2076"
          r="3.72527"
          fill="white"
        />
      </>
    ),
  },

  // The head rises, the antenna comes up, the visor grows, the eyes pop.
  "/images/home/ai-automation-icon.svg": {
    viewBox: "0 0 43 55",
    parts: (
      <>
        <rect
          className="menu-build-rise"
          style={{ "--part": 0 }}
          y="17.3687"
          width="42.8525"
          height="37.0104"
          rx="10.7186"
          fill="black"
        />
        <path
          className="menu-build-lift"
          style={{ "--part": 1 }}
          d="M21.4277 0C24.965 0.000143011 27.832 2.84217 27.832 6.34766C27.8319 9.11969 26.0386 11.4749 23.5391 12.3398V15.2549H19.3154V12.3389C16.8163 11.4737 15.0226 9.11943 15.0225 6.34766C15.0225 2.84208 17.8903 0 21.4277 0Z"
          fill="black"
          fillOpacity="0.3"
        />
        <rect
          className="menu-build-grow"
          style={{ "--part": 2 }}
          x="6.96112"
          y="28.1584"
          width="28.9299"
          height="15.4436"
          rx="7.72181"
          fill="white"
        />
        <ellipse
          className="menu-build-grow"
          style={{ "--part": 3 }}
          cx="14.9819"
          cy="35.8741"
          rx="3.42014"
          ry="3.38938"
          fill="black"
        />
        <ellipse
          className="menu-build-grow"
          style={{ "--part": 3.5 }}
          cx="27.8723"
          cy="35.8742"
          rx="3.42014"
          ry="3.38938"
          fill="black"
        />
      </>
    ),
  },
};

export const hasBuildIcon = (src) => Boolean(ICONS[src]);

// turn: the icon's place in the list, so the icons start one after another.
const MenuIconBuild = ({ src, width, height, turn = 0 }) => {
  const icon = ICONS[src];

  if (!icon) return null;

  return (
    <svg
      aria-hidden
      viewBox={icon.viewBox}
      width={width}
      height={height}
      fill="none"
      overflow="visible"
      style={{ "--turn": turn }}
    >
      {icon.parts}
    </svg>
  );
};

export default MenuIconBuild;

const SHAPES = "path, rect, circle, ellipse, polygon, polyline, line";

const loaded = new Map();
const loading = new Map();

// The fill or stroke a shape ends up with, following its groups up to <svg>.
const inherited = (element, name) => {
  for (
    let node = element;
    node && node.nodeName !== "svg";
    node = node.parentElement
  ) {
    const value = node.getAttribute(name);
    if (value) return value;
  }

  return null;
};

const isPale = (element) =>
  Number(inherited(element, "fill-opacity") ?? 1) < 1 ||
  Number(inherited(element, "opacity") ?? 1) < 1;

// The move for one shape: lines draw, a lone shape spins in, pale layers and
// round shapes grow, bars rise, anything else comes up from below.
const moveFor = (element, total) => {
  const stroke = inherited(element, "stroke");
  const fill = inherited(element, "fill");

  if (stroke && stroke !== "none" && (!fill || fill === "none")) return "draw";
  if (total === 1) return "turn";
  if (isPale(element)) return "grow";
  if (element.nodeName === "rect") return "rise";
  if (element.nodeName === "circle" || element.nodeName === "ellipse")
    return "grow";

  return "lift";
};

// Turns an SVG file into inline markup with a build class on each shape.
// tint paints it in the text colour, like ColorIcon does.
const prepare = (text, src, tint) => {
  const svg = new DOMParser().parseFromString(
    text,
    "image/svg+xml",
  ).documentElement;

  if (svg.nodeName !== "svg") return null;

  // Keep clip-path ids unique on the page.
  const prefix = `mb-${src.replace(/\W/g, "")}-`;

  svg.querySelectorAll("[id]").forEach((node) => {
    node.id = prefix + node.id;
  });

  svg.querySelectorAll("*").forEach((node) => {
    for (const { name, value } of [...node.attributes]) {
      if (value.includes("url(#"))
        node.setAttribute(name, value.replaceAll("url(#", `url(#${prefix}`));
    }
  });

  const shapes = [...svg.querySelectorAll(SHAPES)].filter((shape) => {
    if (shape.closest("defs, clipPath, mask")) return false;

    const fill = inherited(shape, "fill");
    const stroke = inherited(shape, "stroke");

    return (fill && fill !== "none") || (stroke && stroke !== "none");
  });

  // Pale layers build first, then the solid parts on top.
  const ordered = [
    ...shapes.filter(isPale),
    ...shapes.filter((shape) => !isPale(shape)),
  ];

  ordered.forEach((shape, index) => {
    const move = moveFor(shape, ordered.length);

    // The build classes set transform-box, which would move a shape's own
    // transform (like the rotated handle on search.svg). Keep that transform
    // on a wrapper group, so only the shape inside it animates.
    const ownTransform = shape.getAttribute("transform");

    if (ownTransform) {
      const group = svg.ownerDocument.createElementNS(
        "http://www.w3.org/2000/svg",
        "g",
      );

      group.setAttribute("transform", ownTransform);
      shape.removeAttribute("transform");
      shape.replaceWith(group);
      group.append(shape);
    }

    shape.setAttribute("class", `menu-build-${move}`);
    shape.setAttribute(
      "style",
      `--part:${index};${shape.getAttribute("style") ?? ""}`,
    );

    if (move === "draw") shape.setAttribute("pathLength", "1");
  });

  if (tint) {
    svg.querySelectorAll("*").forEach((node) => {
      for (const name of ["fill", "stroke"]) {
        const value = node.getAttribute(name);

        if (value && value !== "none") node.setAttribute(name, "currentColor");
      }
    });
  }

  return {
    viewBox: svg.getAttribute("viewBox"),
    fill: svg.getAttribute("fill") ?? "none",
    inner: svg.innerHTML,
  };
};

const keyOf = (src, tint) => `${src}|${tint ? 1 : 0}`;

const load = (src, tint) => {
  const key = keyOf(src, tint);

  if (!loading.has(key)) {
    loading.set(
      key,
      fetch(src)
        .then((response) => (response.ok ? response.text() : null))
        .then((text) => (text ? prepare(text, src, tint) : null))
        .catch(() => null)
        .then((markup) => {
          loaded.set(key, markup);

          return markup;
        }),
    );
  }

  return loading.get(key);
};

// Loads the menu's icons in the background, so they're ready to build the
// first time the panel opens.
export const preloadBuildIcons = (icons) => {
  icons.forEach(({ src, tint }) => load(src, tint));
};

// An SVG file drawn inline so it builds itself. Until the file has loaded
// (or if it can't be read) the fallback shows instead, so the icon never
// goes missing.
export const BuildIcon = ({
  src,
  tint = false,
  turn = 0,
  className = "",
  style,
  fallback = null,
}) => {
  const key = keyOf(src, tint);
  const [markup, setMarkup] = useState(() => loaded.get(key) ?? null);

  useEffect(() => {
    let active = true;

    load(src, tint).then((result) => {
      if (active) setMarkup(result);
    });

    return () => {
      active = false;
    };
  }, [src, tint]);

  if (!markup) return fallback;

  return (
    <svg
      aria-hidden
      viewBox={markup.viewBox}
      fill={markup.fill}
      overflow="visible"
      className={className}
      style={{ "--turn": turn, ...style }}
      dangerouslySetInnerHTML={{ __html: markup.inner }}
    />
  );
};
