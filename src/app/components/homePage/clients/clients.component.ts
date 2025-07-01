import { NgFor, NgIf } from '@angular/common';
 import { Component } from '@angular/core';


@Component({
  selector: 'app-clients',
  imports: [ NgFor],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {



 activeIndex = 0;

  clients = [
    {
      name: 'David Martino Co',
      shortName: 'David Martino',
      date: '30 November 2021',
      category: 'Financial Apps',
      rating: 4.8,
      message: '“Lorem ipsum dolor sit amet, consectetur adipiscing elit...”',
      image: 'images/images-copy/client-image.jpg',
      position: 'CEO of David Company',
    },
    {
      name: 'Jake Harris Nyo',
      shortName: 'Jake H. Nyo',
      date: '29 November 2021',
      category: 'Digital Business',
      rating: 4.5,
      message: '“CTO, Lorem ipsum dolor sit amet, consectetur adipiscing elit...”',
      image: 'images/images-copy/client-image.jpg',
      position: 'CTO of Digital Company',
    },
    {
      name: 'May Catherina',
      shortName: 'May C.',
      date: '27 November 2021',
      category: 'Business & Economics',
      rating: 4.7,
      message: '“May, Lorem ipsum dolor sit amet, consectetur adipiscing elit...”',
      image: 'images/images-copy/client-image.jpg',
      position: 'Founder of Catherina Co.',
    },
    {
      name: 'Random User',
      shortName: 'Random Staff',
      date: '24 November 2021',
      category: 'New App Ecosystem',
      rating: 3.9,
      message: '“Lorem ipsum dolor sit amet, consectetur adipiscing elit...”',
      image: 'images/images-copy/client-image.jpg',
      position: 'Manager, Digital Company',
    },
    {
      name: 'Mark Amber Do',
      shortName: 'Mark Am',
      date: '21 November 2021',
      category: 'Web Development',
      rating: 4.3,
      message: '“Mark, Lorem ipsum dolor sit amet, consectetur adipiscing elit...”',
      image: 'images/images-copy/client-image.jpg',
      position: 'CTO, Amber Do Company',
    }
  ];

  selectClient(index: number) {
    this.activeIndex = index;
  }

  getStars(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }
}