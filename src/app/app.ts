import { Component, signal, OnInit } from '@angular/core';
import { FaceSnap } from './face-snap/face-snap';
import { MFaceSnap } from './models/m-face-snaps';

@Component({
  selector: 'app-root',
  imports: [FaceSnap],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  faceSnaps!: MFaceSnap[];

  mySnap!: MFaceSnap;
  myOtherSnap!: MFaceSnap;
  myLastSnap!: MFaceSnap;


ngOnInit(): void {
  this.faceSnaps = [ new MFaceSnap(
    'test', 
    'Super desc', 
    'img/images.jpeg', 
    new Date(), 
    10
  ),
   new MFaceSnap(
    '°-°', 
    'Mouai', 
    'https://assets.tiltify.com/uploads/media_type/image/203025/blob-09636982-a21a-494b-bbe4-3692c2720ae3.jpeg', 
    new Date(), 
    103333333
  ),
  new MFaceSnap(
    'titre', 
    'Sur ? ', 
    'https://static.boredpanda.com/blog/wp-content/uploads/2025/10/funny-cat-memes-go-hard-cover_675.jpg', 
    new Date(), 
    100
  )
];
   

  this.faceSnaps[1].setlocation('pff')
}

}
