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

  ngOnInit(): void {
    this.title = 'Test'
    this.description = 'Super description'
    this.createdAt = new Date();
    this.snaps = 0;
    this.imageUrl = 'https://www.reddit.com/r/cats/comments/1eqgyyh/share_your_goofy_cat_close_up/?tl=fr'

  }
}
