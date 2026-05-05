import { Component, OnInit } from '@angular/core';
import {FaceSnapComponent} from './face-snap/face-snap.component';
import { FaceSnapListComponent } from './face-snap-list/face-snap-list.component';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { interval, Observable, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { delay, filter, map, mergeMap, take, tap } from 'rxjs/operators';
import {FormsModule, ReactiveFormsModule} from '@angular/forms'
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports:[
    HeaderComponent,
    RouterOutlet,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
 
  interval$!:Observable<String>;
  

  ngOnInit(): void {
    // this.interval$= interval(1000).pipe(
    //   filter(value => value % 3 ===0),
    //   map( value => value % 2 === 0 ?
    //      `je suis  ${value} et je suis pair`: 
    //      `je suis ${value} et je suis impair`
    //     ),
    //     tap(text => this.logger(text)) 
    //   ); 
    
    

      }

      logger(text:string):void {
        console.log(`Log : ${text}`)
      }
  
}
