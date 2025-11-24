import { Component, OnInit } from '@angular/core';
import { AnalyticsService } from '../analytics.service';

@Component({
  selector: 'app-consumer-home',
  templateUrl: './consumer-home.component.html',
  styleUrls: ['./consumer-home.component.css']
})
export class ConsumerHomeComponent implements OnInit {

  constructor(private ga: AnalyticsService) {}

  ngOnInit() {
    // Set the user type as consumer
    this.ga.setUserType('consumer');

    // Track page view with user_role automatically
    this.ga.page('consumer_home');
  }

  action(name: string) {
    // Track any consumer action; user_role is added automatically
    this.ga.track('consumer_event', { action: name });
  }
}
