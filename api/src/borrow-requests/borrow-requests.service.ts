import { Injectable, NotFoundException } from "@nestjs/common";
import { BorrowStatus } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateBorrowRequestDto } from "./dto/create-borrow-request.dto";
import { calculateFine } from "./fine-calculator";
@Injectable()
export class BorrowRequestsService {
 constructor(private readonly prisma: PrismaService) {}
 async create(userId: number, dto: CreateBorrowRequestDto) {
  const book = await this.prisma.book.findUnique({where:{id:dto.bookId}});
  if (!book) throw new NotFoundException("Book not found");
  if (book.availableCopies < 1) throw new NotFoundException("No copies of this book are currently available");
  return this.prisma.borrowRequest.create({data:{userId,bookId:book.id,bookTitle:book.title,bookAuthor:book.author,dueDate:new Date(Date.now()+14*24*60*60*1000)}});
 }
 findMine(userId:number) { return this.prisma.borrowRequest.findMany({where:{userId},orderBy:{requestDate:"desc"}}); }
 async updateStatus(id:number,status:BorrowStatus) {
  const request=await this.prisma.borrowRequest.findUnique({where:{id}});
  if(!request) throw new NotFoundException("Request not found");
  const data:{status:BorrowStatus;returnDate?:Date;fineAmount?:number}={status};
  if(status===BorrowStatus.RETURNED){const returned=new Date();data.returnDate=returned;data.fineAmount=request.dueDate?calculateFine(request.dueDate,returned):0;}
  return this.prisma.borrowRequest.update({where:{id},data});
 }
}
