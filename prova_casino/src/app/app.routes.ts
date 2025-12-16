import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent } from './auth/register/register';

export const routes: Routes = [
    //sintassi di authGuard
    { path: 'home', component: HomeComponent,
        canActivate: [authGuard] },  
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' },
];
