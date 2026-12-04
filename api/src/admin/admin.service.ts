import { Injectable } from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { BorrowRequestsService } from "../borrow-requests/borrow-requests.service";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly borrowRequestsService: BorrowRequestsService,
  ) {}

  listBorrowRequests(status?: BorrowStatus) {
    return this.prisma.borrowRequest.findMany({
      where: status ? { status } : undefined,
      orderBy: { requestDate: "desc" },
    });
  }

  updateBorrowRequest(id: number, status: BorrowStatus) {
    // Reuse the existing status transition and server-side fine calculation.
    return this.borrowRequestsService.updateStatus(id, status);
  }

  listBookings(date?: string) {
    return this.prisma.booking.findMany({
      where: date ? { date } : undefined,
      orderBy: [{ date: "desc" }, { startTime: "asc" }],
    });
  }
}
