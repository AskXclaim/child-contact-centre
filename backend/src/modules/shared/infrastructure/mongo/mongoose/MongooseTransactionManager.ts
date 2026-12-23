import mongoose from "mongoose";
import TransactionManager from "../../../application/transactions/TransactionManager";
import TransactionContext from "../../../application/transactions/ports/TransactionContext";

export default class MongooseTransactionManager implements TransactionManager {
  async execute<T>(operation: (context: TransactionContext) => Promise<T>): Promise<T> {
    const session = await mongoose.startSession();
    let result!: T;
    try {
      await session.withTransaction(async () => {
        result = await operation({ session });
        return result;
      });
    } finally {
      await session.endSession();
    }
    return result;
  }
}