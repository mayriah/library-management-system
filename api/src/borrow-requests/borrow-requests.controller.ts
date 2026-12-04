import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from "@nestjs/common";
import { BorrowRequestsService } from "./borrow-requests.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { UpdateBorrowStatusDto } from "./dto/update-borrow-status.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { RolesGuard } from "../auth/roles.guard";
import { Roles } from "../auth/roles.decorator";
@Controller("borrow-requests")
@UseGuards(JwtAuthGuard)
export class BorrowRequestsController {
 constructor(private readonly service:BorrowRequestsService){}
 @Post() create(@Req() req:any,@Body() dto:CreateBorrowRequestDto){return this.service.create(req.user.userId,dto);}
 @Get("mine") findMine(@Req() req:any){return this.service.findMine(req.user.userId);}
 @Patch(":id") @UseGuards(JwtAuthGuard,RolesGuard) @Roles("LIBRARIAN")
 updateStatus(@Param("id",ParseIntPipe) id:number,@Body() dto:UpdateBorrowStatusDto){return this.service.updateStatus(id,dto.status);}
}
