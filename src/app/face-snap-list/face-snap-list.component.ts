
import { Component, OnInit } from '@angular/core';
import { FaceSnapComponent } from '../face-snap/face-snap.component';
import { FaceSnap } from '../models/face-snap';
import { FaceSnapService } from '../services/face-snaps.service';
import { interval, Observable, take, tap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-face-snap-list',
  standalone: true,
  imports: [
    FaceSnapComponent,
    CommonModule,
    
  ],
  templateUrl: './face-snap-list.component.html',
  styleUrl: './face-snap-list.component.scss'
})
export class FaceSnapListComponent implements OnInit{
   
  faceSnaps$!:Observable <FaceSnap[]>;

  constructor( private serviceSnap: FaceSnapService ){}

  ngOnInit() {
    this.faceSnaps$= this.serviceSnap.getAllFaceSnap()
     }
}
