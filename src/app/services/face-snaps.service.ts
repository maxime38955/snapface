import { Injectable } from "@angular/core";
import { MFaceSnap } from "../models/m-face-snaps";
import { FaceSnap } from "../face-snap/face-snap";
import { SnapType } from "../models/snap-type.type";


@Injectable({
    providedIn : 'root'
})

export class FaceSnapService {
    private faceSnaps: MFaceSnap[] = 

        [ new MFaceSnap(
          'test', 
          'Super desc', 
          'img/images.jpeg', 
          new Date(), 
          10
        ),
        new MFaceSnap(
          '°__°', 
          'Mouai', 
          'https://assets.tiltify.com/uploads/media_type/image/203025/blob-09636982-a21a-494b-bbe4-3692c2720ae3.jpeg', 
          new Date(), 
          103333333
        ).withLocation('Pffff'),
        new MFaceSnap(
          'titre', 
          'Sur ? ', 
          'https://static.boredpanda.com/blog/wp-content/uploads/2025/10/funny-cat-memes-go-hard-cover_675.jpg', 
          new Date(), 
          100
        )
      ];
        
    
       
      getFaceSnaps(): MFaceSnap[]{
        return [...this.faceSnaps];
      }

         getFaceSnapsById(faceSnapId: string): MFaceSnap{
        const foundFaceSnap = this.faceSnaps.find(faceSnap => faceSnap.id === faceSnapId);
        if (!foundFaceSnap) {
             throw new Error('FaceSnap not found!');
         }
         return foundFaceSnap;
        }

      snapFaceSnapById(faceSnapId: string, snapType: SnapType): void {
    const faceSnap : MFaceSnap = this.getFaceSnapsById(faceSnapId);
      faceSnap.snap(snapType);
      
   
}
}