import { ParentSchema } from "../../../../parent/application";
import { ChildParentRelationshipSchema } from "./ChildParentRelationshipSchema";
import { z } from "zod";

const RegisterChildParentSchema = ParentSchema.extend({
  relationship: ChildParentRelationshipSchema,
});
export type RegisterChildParent = z.infer<typeof RegisterChildParentSchema>;
export { RegisterChildParentSchema };
