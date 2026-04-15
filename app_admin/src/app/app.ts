import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthenticationService } from './services/authentication.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Travlr Getaways Admin';

  constructor(
    private authService: AuthenticationService,
    private router: Router
  ) {}

  public isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  public getUsername(): string {
    const user = this.authService.getCurrentUser();
    return user ? user.name : '';
  }

  public onLogout(): void {
    this.authService.logout();
    this.router.navigate(['login']);
  }
}