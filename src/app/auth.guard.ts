import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from './services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router){

  }
  canActivate(): boolean {
    const token = this.authService.getToken(); // Get token from AuthService
    if (token) {
      return true; // User is logged in, allow access
    } else {
      this.router.navigate(['/login']); // Redirect to login if user is not log in 
      return false;
    }
  }
  
}
