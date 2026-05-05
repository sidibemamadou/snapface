import { HttpClient } from '@angular/common/http';
import { FaceSnap } from './../models/face-snap';
import { Injectable } from "@angular/core";
import { map, Observable, switchMap } from 'rxjs';

@Injectable({
   providedIn: 'root' 
})

export class FaceSnapService {

  constructor(private http:HttpClient){}

   private faceSnaps: FaceSnap[] = [
        new FaceSnap(
          'Archibald',
          'Mon meilleur ami depuis toujours !',
          'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
          new Date(),
          10
        ),
        new FaceSnap(
          'Three Rock Mountain',
          'Un endroit magnifique pour les randonnées.',
          'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Three_Rock_Mountain_Southern_Tor.jpg/2880px-Three_Rock_Mountain_Southern_Tor.jpg',
          new Date(),
          6
        ),
        new FaceSnap(
          'Un bon repas',
          'Mmmh que c\'est bon !',
          'https://wtop.com/wp-content/uploads/2020/06/HEALTHYFRESH.jpg',
          new Date(),
          156
        )
      ];
 getAllFaceSnap(): Observable<FaceSnap[]> {
    return this.http.get<FaceSnap[]>('http://localhost:3000/facesnaps')

 }
 snapFaceSnapById(faceSnapId: number, snapType: 'snap' | 'unsnap'): Observable<FaceSnap> {
  return this.getFaceSnapById(faceSnapId).pipe(
      map(faceSnap => ({
          ...faceSnap,
          snaps: faceSnap.snaps + (snapType === 'snap' ? 1 : -1)
      })),
      switchMap(updatedFaceSnap => this.http.put<FaceSnap>(
          `http://localhost:3000/facesnaps/${faceSnapId}`,
          updatedFaceSnap)
      )
  );
}

getFaceSnapById(faceSnapId: number):Observable <FaceSnap> {
  
  return this.http.get<FaceSnap>(`http://localhost:3000/facesnaps/${faceSnapId}`);
}

addFaceSnap(formValue:{title:string,description:string,imageUrl:string}): Observable<FaceSnap> {
  return this.getAllFaceSnap().pipe(
    map(facesnaps => [...facesnaps].sort((a,b)=>(+a.id) -(+b.id))),
    map(sortedfacesnap =>sortedfacesnap[sortedfacesnap.length - 1]),
    map(previousFacesnap =>({
      ...formValue,
      snaps:0,
      createdDate:new Date(),
      id:previousFacesnap.id +1
    })),
    switchMap (newFacesnap => this.http.post<FaceSnap>('http://localhost:3000/facesnaps',newFacesnap))
  );
}
}
