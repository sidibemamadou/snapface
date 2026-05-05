import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { map, Observable, tap } from 'rxjs';
import { FaceSnap } from '../models/face-snap';
import { CommonModule } from '@angular/common';
import { FaceSnapService } from '../services/face-snaps.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-face-snap',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './new-face-snap.component.html',
  styleUrl: './new-face-snap.component.scss'
})
export class NewFaceSnapComponent implements OnInit {
  snapForm!: FormGroup;
  faceSnapPreview$!: Observable<FaceSnap>;
  urlRegex!: RegExp;

   constructor (private formbuilder:FormBuilder,private facesnapservice:FaceSnapService, private router:Router
   ){}

  ngOnInit(): void {
    this.urlRegex = /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)/;
      this.snapForm= this.formbuilder.group({
        title: [null,[Validators.required] ],
        description:[null,[Validators.required]],
        imageUrl:[null,[Validators.required,Validators.pattern(this.urlRegex)]],
        
      },
      {
        updateOn: 'blur'
    }
    ),
      this.faceSnapPreview$=this.snapForm.valueChanges.pipe(
        map(formvalue => ({
          ...formvalue,
          createdDate: new Date(),
          snaps:0,
          id:0
        }) )
      );
  }
  onSubmitForm() {
   this.facesnapservice.addFaceSnap(this.snapForm.value).pipe(
    tap(()=>this.router.navigateByUrl('/facesnaps'))
   ).subscribe();
  }
}
