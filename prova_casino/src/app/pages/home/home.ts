import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>Home</h1>
      <p *ngIf="userEmail">Benvenuto, {{ userEmail }}</p>
      
      <button (click)="logout()">Logout</button>
    </div>
  `
})
export class HomeComponent implements OnInit {
  userEmail: string | null | undefined = '';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit() {
    // Recuperiamo l'utente corrente [cite: 146]
    const user = this.authService.getCurrentUser();
    this.userEmail = user?.email;
  }

  async logout() {
    // Chiamiamo il metodo logout [cite: 143]
    await this.authService.logout();
    this.router.navigate(['/login']);
  }
}