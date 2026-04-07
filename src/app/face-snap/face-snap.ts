import { Component, OnInit, Input } from '@angular/core';
import { MFaceSnap } from '../models/m-face-snaps';
import {  UpperCasePipe } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-face-snap',
  standalone: true,
  imports: [
   

    UpperCasePipe,
   
],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss',
})
export class FaceSnap {

  @Input() mFaceSnap!: MFaceSnap;
  
   
 
   constructor(private router: Router){
    
   } 

 onViewFaceSnap() {
  this.router.navigateByUrl(`facesnaps/${this.mFaceSnap.id}`);
 
}




}
