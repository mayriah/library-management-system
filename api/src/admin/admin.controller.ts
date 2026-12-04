import {
  Body,
  Controller,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  Patch,
  Query,
  UseGuards,
} from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
import { UpdateBorrowStatusDto } from "../borrow-requests/dto/update-borrow-status.dto";
import { AdminService } from "./admin.service";

@Controller("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("LIBRARIAN")
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("borrow-requests")
  listBorrowRequests(
    @Query("status", new ParseEnumPipe(BorrowStatus, { optional: true }))
    status?: BorrowStatus,
  ) {
    return this.adminService.listBorrowRequests(status);
  }

  @Patch("borrow-requests/:id")
  updateBorrowRequest(
    @Param("id", ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowStatusDto,
  ) {
    return this.adminService.updateBorrowRequest(id, dto.status);
  }

  @Get("bookings")
  listBookings(@Query("date") date?: string) {
    return this.adminService.listBookings(date);
  }
}
