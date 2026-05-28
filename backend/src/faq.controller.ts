import { Controller, Get, Post, Body } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FAQ, FAQDocument } from './faqs/schemas/faq.schema';

@Controller('api/faqs')
export class FaqController {
  constructor(
    @InjectModel(FAQ.name) private readonly faqModel: Model<FAQDocument>,
  ) {}

  @Get()
  async getAllFaqs(): Promise<FAQ[]> {
    return this.faqModel.find().exec();
  }
  @Post()

async createFAQ(@Body() body: any) {

  const faq = new this.faqModel({
    question: body.question,
    answer: body.answer,
    category: body.category,
    actionUrl: body.actionUrl,
  });

  return faq.save();
}
}
