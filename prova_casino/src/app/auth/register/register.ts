import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necessario per ngModel
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  async onRegister() {
    try {
      // Chiamiamo il metodo register creato nel service [cite: 135]
      await this.authService.register(this.email, this.password);
      // Se non ci sono errori, navighiamo alla Home 
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage = "Errore durante la registrazione: " + error.message;
    }
  }
}