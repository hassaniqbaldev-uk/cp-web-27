// Schema for the blog. sanity.config.js loads it into the Studio at /studio;
// lib/sanity/queries/posts.js reads the same fields on the site.
import author from "./author";
import category from "./category";
import post from "./post";

export const schemaTypes = [post, category, author];
