import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

// The Sanity Studio for writing blog posts. It sits outside the (site) group,
// so it has no site header or footer.
export const dynamic = "force-static";

export { metadata, viewport } from "next-sanity/studio";

const StudioPage = () => (
  // data-lenis-prevent: the site's smooth scroll would otherwise swallow the
  // mouse wheel inside the Studio's panels.
  <div data-lenis-prevent>
    <NextStudio config={config} />
  </div>
);

export default StudioPage;
