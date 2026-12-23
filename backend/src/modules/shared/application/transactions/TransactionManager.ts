import TransactionContext from "./ports/TransactionContext";

export default interface TransactionManager {
  execute<T>(operation: (context: TransactionContext) => Promise<T>): Promise<T>;
}
