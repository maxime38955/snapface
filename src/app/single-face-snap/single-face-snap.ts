import { Component, OnInit } from '@angular/core';
import { MFaceSnap } from '../models/m-face-snaps';
import { DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { FaceSnapService } from '../services/face-snaps.service';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-single-face-snap',
  standalone: true,
  imports: [
    NgStyle,
    NgClass,
    UpperCasePipe,
    DatePipe,
    DecimalPipe,
    RouterLink
],
  templateUrl: './single-face-snap.html',
  styleUrl: './single-face-snap.scss',
})
export class SignleFaceSnap implements OnInit {

  mFaceSnap!: MFaceSnap;
  
   
  buttonText!: string; 
  userHasSnapped!: boolean;

  constructor(private faceSnapsService: FaceSnapService, private route: ActivatedRoute) {
  }



  ngOnInit(): void {
  
    this.preparInterface();

    this.getFaceSnap();

  }

  private preparInterface() {
    this.buttonText = "snap !";
    this.userHasSnapped = false;
  }

  private getFaceSnap() {
    const faceSnapId = this.route.snapshot.params['id'];
    this.mFaceSnap = this.faceSnapsService.getFaceSnapsById(faceSnapId);
  }

  onSnap(): void {
    if(this.userHasSnapped){
       this.unSnap()
    }
    else{
       this.snap() 
    } 
  }

  snap() {
      this.buttonText = "Unsnap !"
      this.faceSnapsService.snapFaceSnapById(this.mFaceSnap.id, 'snap');
      this.userHasSnapped = true;
  }

  unSnap() {
      this.buttonText = "Snap !"
      this.faceSnapsService.snapFaceSnapById(this.mFaceSnap.id, 'unsnap');
      this.userHasSnapped = false;
  }



}
