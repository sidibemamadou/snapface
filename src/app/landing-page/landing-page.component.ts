import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    FormsModule,
    
  ],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
  userEmail!:String;

  constructor(private router:Router){}
OnContinue() {
 this.router.navigateByUrl('facesnaps');
}

onSubmitForm(form: NgForm) : void {
  console.log(form.value)
}

}
