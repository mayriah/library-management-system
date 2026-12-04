import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { BorrowRequestsModule } from "../borrow-requests/borrow-requests.module";
import { AdminController } from "./admin.controller";
import { AdminService } from "./admin.service";

@Module({
  imports: [AuthModule, BorrowRequestsModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
