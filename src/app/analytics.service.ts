import { Injectable } from '@angular/core';

declare let gtag: Function;

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  private userRole: 'business' | 'consumer' = 'consumer';

  setUserType(type: 'business' | 'consumer') {
    this.userRole = type;
    gtag('set', 'user_properties', {
      'user_role': type
    });
  }

  page(name: string) {
    gtag('event', 'page_view', {
      page_title: name,
      'user_role': this.userRole
    });
  }

  track(eventName: string, data: any = {}) {
    gtag('event', eventName, {
      ...data,
      'user_role': this.userRole
    });
  }
}
