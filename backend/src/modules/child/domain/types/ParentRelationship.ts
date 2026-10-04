export const ParentRelationship = [
  "mother",
  "father",
  "step_mother",
  "step_father",
  "grandparent",
  "guardian",
  "foster_carer",
  "other",
];
export type ParentRelationship = (typeof ParentRelationship)[keyof typeof ParentRelationship];
