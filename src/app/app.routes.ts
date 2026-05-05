import { Routes } from '@angular/router';
import { FaceSnapListComponent } from './face-snap-list/face-snap-list.component';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { SingleFaceSnapComponentComponent } from './single-face-snap-component/single-face-snap-component.component';
import { NewFaceSnapComponent } from './new-face-snap/new-face-snap.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
    { path: 'facesnaps', component: FaceSnapListComponent,canActivate :[AuthGuard]},
    {path: '', component: LandingPageComponent,canActivate :[AuthGuard]},
    {path: 'facesnaps/:id', component:SingleFaceSnapComponentComponent,canActivate :[AuthGuard] },
    {path: 'create', component: NewFaceSnapComponent,canActivate :[AuthGuard] },
    { path: 'auth/login', component: LoginComponent }
];
