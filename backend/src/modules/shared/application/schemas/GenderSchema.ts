import * as z from "zod";
import { Genders } from "../../../../shared/types";

export const GenderSchema = z.enum([...Genders]);

export type Gender = z.infer<typeof GenderSchema>;
