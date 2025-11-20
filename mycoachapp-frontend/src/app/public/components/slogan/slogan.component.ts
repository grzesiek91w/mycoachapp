import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-slogan',
  standalone: false,
  templateUrl: './slogan.component.html',
  styleUrls: ['./slogan.component.scss']
})
export class SloganComponent implements OnInit, OnDestroy {

  images = [
    'assets/gallery/slogan_1.png',
    'assets/gallery/slogan_2.png',
    'assets/gallery/slogan_3.png',
    'assets/gallery/slogan_4.png',
    'assets/gallery/slogan_5.png',
  ];

  currentIndex = 0;
  intervalId: any;

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, 4000);
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}
