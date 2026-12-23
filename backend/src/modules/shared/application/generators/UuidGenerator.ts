import { randomUUID } from "node:crypto";
import IdGenerator from "../ports/IdGenerator";

export default class UuidGenerator implements IdGenerator {
  generate = (): string => randomUUID();
}
