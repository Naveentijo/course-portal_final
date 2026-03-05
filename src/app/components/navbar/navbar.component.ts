import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../services/auth.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  isAuthenticated$!: Observable<boolean>;
  userEmail: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.userEmail = this.authService.getCurrentUserEmail();
  }

  login() {
    // Mock login for demo
    this.authService.login('student@example.com', 'password').subscribe(
      success => {
        if (success) {
          this.userEmail = this.authService.getCurrentUserEmail();
        }
      }
    );
  }

  logout() {
    this.authService.logout();
    this.userEmail = null;
    this.router.navigate(['/courses']);
  }
}
