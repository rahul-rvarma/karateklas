import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type AttendanceState = 'unmarked' | 'present' | 'absent';

interface RosterEntry {
  id: string;
  name: string;
  belt: string;
  state: AttendanceState;
}

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attendance.component.html',
})
export class AttendanceComponent {
  // TODO: replace with `GET /attendance/session/:sessionId/roster`
  roster: RosterEntry[] = [
    { id: 'MZ-9042', name: 'Takeshi Kovacs', belt: 'Black Belt (1st Dan)', state: 'unmarked' },
    { id: 'MZ-8831', name: 'Elena Rodriguez', belt: 'Brown Belt', state: 'present' },
    { id: 'MZ-9112', name: 'Liam Sterling', belt: 'Green Belt', state: 'absent' },
    { id: 'MZ-8720', name: 'Sarah Jenkins', belt: 'Black Belt (2nd Dan)', state: 'unmarked' },
  ];

  mark(entry: RosterEntry, state: AttendanceState) {
    entry.state = entry.state === state ? 'unmarked' : state;
    // TODO: POST /attendance/session/:sessionId/mark { studentId, present }
  }

  get presentCount(): number {
    return this.roster.filter((r) => r.state === 'present').length;
  }

  // TODO: POST /attendance/session/:sessionId/submit — finalizes today's log
  submitLog() {}
}
