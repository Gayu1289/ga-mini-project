import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../analytics.service';

@Component({
  selector: 'app-business-home',
  templateUrl: './business-home.component.html',
  styleUrls: ['./business-home.component.css']
})
export class BusinessHomeComponent implements OnInit {

  constructor(private ga: AnalyticsService) {}

  ngOnInit() {
    // Set the user type as business
    this.ga.setUserType('business');

    // Track page view with user_role automatically
    this.ga.page('business_home');
  }

  action(name: string) {
    // Track any business action; user_role is added automatically
    this.ga.track('business_event', { action: name });
  }
}
