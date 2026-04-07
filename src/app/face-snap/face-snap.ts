import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-face-snap',
  imports: [],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss',
})
export class FaceSnap implements OnInit {
  title!: string;
  description!: string;
  createdAt!: Date;
  snaps!: number;
  imageUrl!: string;
  buttonText!: string;
  userHasSnapped!: boolean;

  ngOnInit(): void {
    this.title = 'Test'
    this.description = 'Super description'
    this.createdAt = new Date();
    this.snaps = 0;
    this.imageUrl = 'img/images.jpeg';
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
      this.snaps++;
      this.userHasSnapped = true;
  }
  unSnap() {
      this.buttonText = "Snap !"
      this.snaps--;
      this.userHasSnapped = false;
  }

}
