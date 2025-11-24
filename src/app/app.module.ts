import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { BusinessHomeComponent } from './business-home/business-home.component';
import { ConsumerHomeComponent } from './consumer-home/consumer-home.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    BusinessHomeComponent,
    ConsumerHomeComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
