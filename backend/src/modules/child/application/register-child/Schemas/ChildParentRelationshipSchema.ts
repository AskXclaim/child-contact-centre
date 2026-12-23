import { z } from "zod";
import { ParentRole } from "../../../domain/types/ParentRole";
import { ParentRelationship } from "../../../domain/types/ParentRelationship";

export const ChildParentRelationshipSchema = z.object({
  role: z.enum(ParentRole),
  relationship: z.enum(ParentRelationship),
});

export type ChildParentRelationship = z.infer<typeof ChildParentRelationshipSchema>;
