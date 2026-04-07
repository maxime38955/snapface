import { Component, OnInit, Input } from '@angular/core';
import { MFaceSnap } from '../models/m-face-snaps';

@Component({
  selector: 'app-face-snap',
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss',
})
export class FaceSnap implements OnInit {

  @Input() mFaceSnap!: MFaceSnap;
  
   
  buttonText!: string;
  userHasSnapped!: boolean;

  ngOnInit(): void {
  
    this.buttonText = "snap !";
    this.userHasSnapped = false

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
      this.mFaceSnap.addSnap();
      this.userHasSnapped = true;
  }

  unSnap() {
      this.buttonText = "Snap !"
      this.mFaceSnap.removeSnap();
      this.userHasSnapped = false;
  }

}
