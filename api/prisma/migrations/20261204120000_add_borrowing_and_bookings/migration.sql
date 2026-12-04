CREATE TYPE "BorrowStatus" AS ENUM ('REQUESTED','APPROVED','BORROWED','RETURNED','OVERDUE','CANCELLED');
CREATE TABLE "BorrowRequest" ("id" SERIAL PRIMARY KEY,"userId" INTEGER NOT NULL,"bookId" INTEGER NOT NULL,"bookTitle" TEXT NOT NULL,"bookAuthor" TEXT NOT NULL,"status" "BorrowStatus" NOT NULL DEFAULT 'REQUESTED',"requestDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,"dueDate" TIMESTAMP(3),"returnDate" TIMESTAMP(3),"fineAmount" DOUBLE PRECISION NOT NULL DEFAULT 0);
CREATE TYPE "BookingStatus" AS ENUM ('CONFIRMED','CANCELLED');
CREATE TABLE "Space" ("id" SERIAL PRIMARY KEY,"name" TEXT NOT NULL,"capacity" INTEGER NOT NULL);
CREATE TABLE "Booking" ("id" SERIAL PRIMARY KEY,"userId" INTEGER NOT NULL,"spaceId" INTEGER NOT NULL,"date" TEXT NOT NULL,"startTime" TEXT NOT NULL,"endTime" TEXT NOT NULL,"status" "BookingStatus" NOT NULL DEFAULT 'CONFIRMED');
CREATE INDEX "BorrowRequest_userId_idx" ON "BorrowRequest"("userId");
CREATE INDEX "Booking_spaceId_date_status_idx" ON "Booking"("spaceId","date","status");
