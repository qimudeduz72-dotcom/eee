import { Controller, Post, Body, Req } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import express from 'express';
import { FormService } from './form.service';
import { SubmitFormDto } from './dto/submit-form.dto';

@Controller('form')
export class FormController {
  constructor(private readonly formService: FormService) {}

  @Post('submit')
  @Throttle({ default: { ttl: 60000, limit: 3 } })
  async submit(@Body() dto: SubmitFormDto, @Req() req: express.Request) {
    const ip = req.headers['x-forwarded-for']?.toString().split(',')[0] ?? req.socket.remoteAddress ?? 'unknown';
    await this.formService.handleSubmit(dto, ip);
    return { success: true, message: 'Форма отправлена!' };
  }
}