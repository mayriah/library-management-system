import { BadRequestException, ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBookingDto } from "./dto/create-booking.dto";
@Injectable()
export class BookingsService {
 constructor(private readonly prisma:PrismaService){}
 async create(userId:number,dto:CreateBookingDto){
  if(dto.startTime>=dto.endTime) throw new BadRequestException("endTime must be later than startTime");
  const space=await this.prisma.space.findUnique({where:{id:dto.spaceId}});
  if(!space) throw new NotFoundException("Space not found");
  const conflict=await this.prisma.booking.findFirst({where:{spaceId:dto.spaceId,date:dto.date,status:"CONFIRMED",startTime:{lt:dto.endTime},endTime:{gt:dto.startTime}}});
  if(conflict) throw new ConflictException("This space is already booked for that time");
  return this.prisma.booking.create({data:{...dto,userId}});
 }
}
