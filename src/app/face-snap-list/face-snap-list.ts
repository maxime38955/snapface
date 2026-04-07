import { Component, OnInit } from '@angular/core';
import { FaceSnap } from '../face-snap/face-snap';
import { MFaceSnap } from '../models/m-face-snaps';
import { FaceSnapService } from '../services/face-snaps.service';

@Component({
  selector: 'app-face-snap-list',
  standalone: true,
 imports: [FaceSnap],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss',
})
export class FaceSnapList implements OnInit{


 faceSnaps!: MFaceSnap[];

 constructor( private faceSnapsService: FaceSnapService) {}

  ngOnInit(): void {
    this.faceSnaps =  this.faceSnapsService.getFaceSnaps();
     
  }

}
