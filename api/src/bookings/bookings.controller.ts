import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CreateBookingDto } from "./dto/create-booking.dto";
import { BookingsService } from "./bookings.service";
@Controller("bookings") @UseGuards(JwtAuthGuard)
export class BookingsController { constructor(private readonly service:BookingsService){} @Post() create(@Req() req:any,@Body() dto:CreateBookingDto){return this.service.create(req.user.userId,dto);} }
