import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';
// import { CreateMailDto } from './dto/create-mail.dto';
// import { UpdateMailDto } from './dto/update-mail.dto';

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('MAIL_HOST'),
      port: this.configService.get('MAIL_PORT'),
      secure: false, // true if using 465
      auth: {
        user: this.configService.get('MAIL_USER'),
        pass: this.configService.get('MAIL_PASS'),
      },
    });
  }

  async sendWelcomeEmail(to: string, username: string) {
    const from = this.configService.get('MAIL_FROM') || '"App Support" <no-reply@app.com>';

    const mailOptions = {
      from,
      to,
      subject: 'Welcome to Our App 🎉',
      html: `
        <h2>Welcome, ${username}!</h2>
        <p>We’re excited to have you join the Code Copilot. Get started by integrating your Github and/or LeetCode accounts and let us be your daily code tracker.</p>
        <br>
        <p>Cheers,<br>The App Team</p>
      `,
    };

    await this.transporter.sendMail(mailOptions);
  }
}