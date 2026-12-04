import { createCn } from "cn/config";

/** The type roles, defined as `type-*` utilities in src/index.css. */
const typeRoles = [
  "display",
  "section",
  "stat",
  "title",
  "title-sm",
  "lead",
  "body",
  "body-sm",
  "button",
  "label",
  "mono",
];

/**
 * clsx + tailwind-merge, taught that a `type-*` role sets font, size, weight, line height,
 * tracking and case together — so `cn("text-sm font-medium", "type-title")` keeps only `type-title`.
 */
export const cn = createCn({
  extend: {
    classGroups: { "type-role": [{ type: typeRoles }] },
    conflictingClassGroups: {
      "type-role": [
        "font-family",
        "font-size",
        "font-weight",
        "leading",
        "tracking",
        "text-transform",
      ],
    },
  },
});
