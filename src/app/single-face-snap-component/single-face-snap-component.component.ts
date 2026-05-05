import { Component, OnInit,Input } from '@angular/core';
import { FaceSnapService } from '../services/face-snaps.service';
import { FaceSnap } from '../models/face-snap';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, NgClass } from '@angular/common';
import { Observable, tap } from 'rxjs';
@Component({
  selector: 'app-single-face-snap-component',
  standalone: true,
  imports: [
    NgClass,
    CommonModule
  ],
  templateUrl: './single-face-snap-component.component.html',
  styleUrl: './single-face-snap-component.component.scss'
})
export class SingleFaceSnapComponentComponent implements OnInit {

  snapButtonText!: String;
  userHasSnaped!:boolean;
  faceSnap!: FaceSnap;
  faceSnap$!:Observable<FaceSnap>;
  
  constructor(private faceSnapsService: FaceSnapService,  private route: ActivatedRoute) {}

  ngOnInit(): void {// il est executé apres le constructeur
      // c'est ici qu'on va initialiser toutes les proprièté du component
     
     this.snapButtonText='Oh Snap!';
     this.userHasSnaped=false;

     const faceSnapId = +this.route.snapshot.params['id'];
     this.faceSnap$ = this.faceSnapsService.getFaceSnapById(faceSnapId);
  }
  onSnap (faceSnapId: number): void {
   if (this.snapButtonText==='Oh Snap!') {
    this.faceSnap$= this.faceSnapsService.snapFaceSnapById(faceSnapId,'snap').pipe(
      tap(()=>{         
         this.snapButtonText= 'Oops Unsnap!'
         this.userHasSnaped=false;
      })
    );
     }  else{ 
      this.faceSnap$= this.faceSnapsService.snapFaceSnapById(faceSnapId,'unsnap').pipe(
          tap(()=>{
             this.snapButtonText= 'Oh Shap!'
             this.userHasSnaped=true;
            
          })
 );
        
        
   }
  }

}
