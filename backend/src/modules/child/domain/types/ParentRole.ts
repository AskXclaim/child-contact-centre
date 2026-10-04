export const ParentRole = ["parent", "guardian", "parent_figure"];

export type ParentRole = (typeof ParentRole)[keyof typeof ParentRole];
