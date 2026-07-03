import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface StatCard {
  label: string;
  value: string;
}

interface TodaySession {
  time: string;
  endTime: string;
  name: string;
  expected: number;
  status: 'live' | 'scheduled';
}

interface ActivityItem {
  icon: string;
  iconColor: string;
  text: string;
  time: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  // TODO: replace with a call to the `getDashboardStats` API endpoint
  // (aggregates students/attendance/fees collections in Firestore).
  stats: StatCard[] = [
    { label: 'Total Students', value: '142' },
    { label: 'Active This Week', value: '94%' },
    { label: 'New Enrollments', value: '12' },
    { label: 'Pending Fees', value: '$1,240' },
  ];

  // TODO: replace with `GET /sessions/today`
  todaySessions: TodaySession[] = [
    { time: '16:40', endTime: '18:40', name: 'Intermediate Karate', expected: 24, status: 'live' },
    { time: '19:00', endTime: '20:30', name: 'Black Belt Advanced', expected: 12, status: 'scheduled' },
    { time: '20:45', endTime: '22:00', name: 'Adult Fundamentals', expected: 18, status: 'scheduled' },
  ];

  // TODO: replace with `GET /activity/recent`
  activity: ActivityItem[] = [
    { icon: 'person_add', iconColor: 'text-green-500 bg-green-500/20', text: 'Elias Thorne signed up for Annual Membership.', time: '2 mins ago' },
    { icon: 'military_tech', iconColor: 'text-primary bg-primary/20', text: 'Sarah Jenkins promoted to Blue Belt.', time: '45 mins ago' },
    { icon: 'account_balance_wallet', iconColor: 'text-blue-400 bg-blue-500/20', text: 'Payment received from Marcus Zhao ($120.00).', time: '2 hours ago' },
    { icon: 'warning', iconColor: 'text-orange-400 bg-orange-500/20', text: 'Attendance drop warning: Junior Class B.', time: '4 hours ago' },
  ];
}
