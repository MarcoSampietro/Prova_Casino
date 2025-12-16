import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  async onLogin() {
    try {
      // Chiamiamo il metodo login creato nel service 
      await this.authService.login(this.email, this.password);
      // Se il login ha successo, navighiamo alla Home 
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.errorMessage = "Email o password non validi.";
    }
  }
}