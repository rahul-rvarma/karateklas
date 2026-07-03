import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { ShellComponent } from './layout/shell/shell.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { StudentsComponent } from './pages/students/students.component';
import { AttendanceComponent } from './pages/attendance/attendance.component';
import { FeesComponent } from './pages/fees/fees.component';
import { WhatsappComponent } from './pages/whatsapp/whatsapp.component';

// No AuthGuard yet, as requested — every route is open.
// Add a `canActivate: [authGuard]` on the shell route once Firebase Auth is wired in.
export const routes: Routes = [
  { path: 'login', component: LoginComponent, title: 'Sign In · KarateKlas' },
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Dashboard · KarateKlas' },
      { path: 'students', component: StudentsComponent, title: 'Students · KarateKlas' },
      { path: 'attendance', component: AttendanceComponent, title: 'Attendance · KarateKlas' },
      { path: 'fees', component: FeesComponent, title: 'Fees & Billing · KarateKlas' },
      { path: 'whatsapp', component: WhatsappComponent, title: 'WhatsApp · KarateKlas' },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
