import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;

  constructor(private router: Router) {}

  // TODO: replace with Firebase Auth `signInWithEmailAndPassword(email, password)`.
  // No AuthGuard yet — this just navigates straight to the dashboard.
  signIn() {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
      this.router.navigateByUrl('/dashboard');
    }, 600);
  }
}
