import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MessageLog {
  name: string;
  type: 'Fee Reminder' | 'Bill';
  time: string;
  status: 'Delivered' | 'Read' | 'Failed';
}

@Component({
  selector: 'app-whatsapp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp.component.html',
})
export class WhatsappComponent {
  // TODO: flip once Meta Business verification is complete (MOU Section 6)
  metaVerified = false;

  // TODO: GET /whatsapp/logs
  logs: MessageLog[] = [
    { name: 'Kabir Rao', type: 'Fee Reminder', time: 'Today, 10:12 AM', status: 'Delivered' },
    { name: 'Myra Singh', type: 'Fee Reminder', time: 'Today, 10:12 AM', status: 'Read' },
    { name: 'Aarav Mehta', type: 'Bill', time: 'Yesterday, 6:40 PM', status: 'Read' },
  ];

  // TODO: POST /whatsapp/send-fee-reminders (bulk, all students marked Due)
  sendAllReminders() {}
}
