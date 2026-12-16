-- CreateEnum
CREATE TYPE "transaction_status" AS ENUM ('HELD', 'COMPLETED', 'FAILED');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "accounts" (
    "id" SERIAL PRIMARY KEY,
    "user_id" INTEGER NOT NULL,
    "currency" CHAR(3) NOT NULL,
    FOREIGN KEY ("user_id") REFERENCES "users"("id") 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "transactions" (
    "id" SERIAL PRIMARY KEY,
    "account_from" INTEGER,
    "account_to" INTEGER,
    "amount" NUMERIC(18, 2) NOT NULL CHECK (amount >= 0),
    "status" "transaction_status" NOT NULL,
    "parent_id" INTEGER,
    "created_at" TIMESTAMPTZ(3) NOT NULL,
    FOREIGN KEY ("account_from") REFERENCES "accounts"("id") 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE,
    FOREIGN KEY ("account_to") REFERENCES "accounts"("id") 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE,
    FOREIGN KEY ("parent_id") REFERENCES "transactions"("id") 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE
);


SET TIMEZONE TO 'Europe/Moscow';