import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AnalyticsService } from '../analytics.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router: Router, private ga: AnalyticsService) {}

  login(type: 'business' | 'consumer') {

    // Set user role in analytics service
    this.ga.setUserType(type);

    // Send event with user_role instead of user_type
    this.ga.track('login', {
      user_role: type
    });

    // Navigate
    if (type === 'business') this.router.navigate(['/business']);
    else this.router.navigate(['/consumer']);
  }
}
