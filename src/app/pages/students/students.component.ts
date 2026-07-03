import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Student {
  id: string;
  name: string;
  belt: string;
  beltColorClass: string;
  enrollment: string;
  session: string;
  classType: string;
  active: boolean;
}

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './students.component.html',
})
export class StudentsComponent {
  // TODO: replace with `GET /students` (Firestore `students` collection)
  students: Student[] = [
    { id: 'ZMA-4029', name: 'Kenji Watanabe', belt: 'Black Belt', beltColorClass: 'bg-primary text-on-primary', enrollment: 'Jan 12, 2022', session: 'Mon-Wed 4:40pm', classType: 'Advanced Class', active: true },
    { id: 'ZMA-4105', name: 'Sarah Chen', belt: 'Blue Belt', beltColorClass: 'bg-blue-600 text-white', enrollment: 'Mar 20, 2023', session: 'Tue-Thu 5:30pm', classType: 'Intermediate Class', active: true },
    { id: 'ZMA-4212', name: 'Marcus Thorne', belt: 'Yellow Belt', beltColorClass: 'bg-yellow-400 text-black', enrollment: 'Nov 05, 2023', session: 'Mon-Wed 4:40pm', classType: 'Beginner Class', active: false },
    { id: 'ZMA-4301', name: 'Elena Rodriguez', belt: 'Orange Belt', beltColorClass: 'bg-orange-600 text-white', enrollment: 'Feb 14, 2024', session: 'Sat 10:00am', classType: 'Kids Class', active: true },
  ];

  showAddForm = false;
  toggleAddForm() { this.showAddForm = !this.showAddForm; }

  // TODO: POST /students on submit
  saveStudent() { this.showAddForm = false; }
}
