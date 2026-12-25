// Schema for the blog's Sanity Studio. Copy this folder into your Studio
// project and pass `schemaTypes` to defineConfig({ schema: { types } }).
// The website itself never imports these files.
import author from "./author";
import category from "./category";
import post from "./post";

export const schemaTypes = [post, category, author];
