import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { BusinessHomeComponent } from './business-home/business-home.component';
import { ConsumerHomeComponent } from './consumer-home/consumer-home.component';


const routes: Routes = [
{ path: '', component: LoginComponent },
{ path: 'business', component: BusinessHomeComponent },
{ path: 'consumer', component: ConsumerHomeComponent }
];


@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule {}