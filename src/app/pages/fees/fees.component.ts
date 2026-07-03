import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FeeRow {
  initials: string;
  name: string;
  belt: string;
  beltColorClass: string;
  dueDate: string;
  amount: string;
  status: 'Paid' | 'Overdue' | 'Pending';
}

@Component({
  selector: 'app-fees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fees.component.html',
})
export class FeesComponent {
  activeTab: 'fees' | 'tournaments' = 'fees';
  showModal = false;

  // TODO: replace with `GET /fees` (Firestore `fees/{studentId}/payments/{month}`)
  rows: FeeRow[] = [
    { initials: 'MK', name: 'Marcus Kael', belt: 'Black Belt', beltColorClass: 'bg-[#410007] text-primary border border-primary/20', dueDate: 'Nov 01, 2024', amount: '$120.00', status: 'Paid' },
    { initials: 'LS', name: 'Lina Sato', belt: 'Blue Belt', beltColorClass: 'bg-[#002121] text-[#00E5E5] border border-[#00E5E5]/20', dueDate: 'Oct 28, 2024', amount: '$120.00', status: 'Overdue' },
    { initials: 'JT', name: 'James Thorne', belt: 'White Belt', beltColorClass: 'bg-surface-variant text-on-surface-variant border border-outline', dueDate: 'Nov 15, 2024', amount: '$120.00', status: 'Pending' },
  ];

  switchTab(tab: 'fees' | 'tournaments') { this.activeTab = tab; }
  openModal() { this.showModal = true; }
  closeModal() { this.showModal = false; }

  // TODO: POST /fees/record-payment
  confirmPayment() { this.closeModal(); }

  // TODO: POST /whatsapp/send-fee-reminder { studentId }
  sendReminder(row: FeeRow) {}
}
