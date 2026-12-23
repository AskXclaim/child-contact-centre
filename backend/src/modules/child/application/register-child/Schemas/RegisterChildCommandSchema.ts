import * as z from "zod";
import { ChildSchema } from "../../index";
import { RegisterChildParentSchema } from "./RegisterChildParentSchema";

export const RegisterChildCommandSchema = z.object({
  child: ChildSchema,
  father: RegisterChildParentSchema,
  mother: RegisterChildParentSchema,
});
export type RegisterChildCommand = z.infer<typeof RegisterChildCommandSchema>;
