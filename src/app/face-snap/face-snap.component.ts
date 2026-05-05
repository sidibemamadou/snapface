import { Component, Input, OnInit, } from '@angular/core';
import { FaceSnap } from '../models/face-snap';
import { CommonModule, NgClass } from '@angular/common';
import { FaceSnapService } from '../services/face-snaps.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-face-snap',
  standalone: true,
  imports: [
    NgClass,
    CommonModule
  ],
  templateUrl: './face-snap.component.html',
  styleUrl: './face-snap.component.scss'
})
export class FaceSnapComponent implements OnInit {

snapButtonText!: String;
userHasSnaped!:boolean;
@Input() faceSnap!: FaceSnap

constructor(private faceSnapsService: FaceSnapService, private route: Router) {}
ngOnInit(): void {// il est executé apres le constructeur
    // c'est ici qu'on va initialiser toutes les proprièté du component
   
   this.snapButtonText='Oh snap!';
   this.userHasSnaped=false;
}
// onSnap (): void {
//  if (this.userHasSnaped) {
//   this.faceSnapsService.unsnapFaceSnapById(+this.faceSnap.id);
  
//   this.snapButtonText= 'Oh Snap!'
//   this.userHasSnaped=false;
  
//  } else{
//       this.faceSnapsService.snapFaceSnapById(+this.faceSnap.id)
//       this.snapButtonText= 'Oops Unship!'
//       this.userHasSnaped=true;
      
//  }
// }

onViewFaceSnap(){
  this.route.navigateByUrl(`facesnaps/${this.faceSnap.id}`);
}

}
