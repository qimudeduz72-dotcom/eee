import { Injectable, OnModuleInit, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Bot } from 'grammy';

@Injectable()
export class TelegramService implements OnModuleInit {
  private bot: Bot;
  private chatId: string;
  private readonly logger = new Logger(TelegramService.name);

  constructor(private configService: ConfigService) {
    const token = this.configService.getOrThrow<string>('TELEGRAM_BOT_TOKEN');
    this.chatId = this.configService.getOrThrow<string>('TELEGRAM_CHAT_ID');
    this.bot = new Bot(token);
  }

  async onModuleInit() {
    
    try {
      const me = await this.bot.api.getMe();
      this.logger.log(`Telegram bot connected: @${me.username}`);
    } catch (e) {
      this.logger.error('Failed to connect Telegram bot', e.message);
    }
  }

  async sendMessage(text: string): Promise<void> {
    await this.bot.api.sendMessage(this.chatId, text, {
      parse_mode: 'HTML',
    });
  }
}