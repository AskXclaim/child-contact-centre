import { ClientSession } from "mongoose";
export default interface TransactionContext {
  session: ClientSession;
}
