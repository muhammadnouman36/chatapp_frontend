import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';


@Component({
  selector: 'app-clients',
  imports: [NgFor],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {



  activeIndex = 0;

  clients = [
    {
      name: 'David Martino',
      shortName: 'David M.',
      date: '30 November 2021',
      category: 'Financial Apps',
      rating: 4.8,
      message: '“This chat app transformed the way our financial team communicates. Fast, secure, and incredibly reliable — highly recommended.”',
      image: 'images/images-copy/client-image.jpg',
      position: 'CEO, Martino Finance'
    },
    {
      name: 'Jake Harrison',
      shortName: 'Jake H.',
      date: '29 November 2021',
      category: 'Digital Business',
      rating: 4.5,
      message: '“We’ve integrated this platform into our digital operations, and the real-time sync across devices is top-notch.”',
      image: 'images/images-copy/client-image.jpg',
      position: 'CTO, NyoTech Solutions'
    },
    {
      name: 'May Catherina',
      shortName: 'May C.',
      date: '27 November 2021',
      category: 'Business & Economics',
      rating: 4.7,
      message: '“As a startup founder, communication is key. This app made it easier for my remote teams to collaborate without a hitch.”',
      image: 'images/images-copy/client-image.jpg',
      position: 'Founder, Catherina Group'
    },
    {
      name: 'Sarah Malik',
      shortName: 'Sarah M.',
      date: '24 November 2021',
      category: 'New App Ecosystem',
      rating: 4.2,
      message: '“I’ve tried a dozen messaging tools, but this one stood out for its simplicity and speed. It just works — no fluff.”',
      image: 'images/images-copy/client-image.jpg',
      position: 'Product Manager, AppCore'
    },
    {
      name: 'Mark Donovan',
      shortName: 'Mark D.',
      date: '21 November 2021',
      category: 'Web Development',
      rating: 4.3,
      message: '“Communication between developers is crucial. This chat app fits perfectly into our dev workflow. Great UI too!”',
      image: 'images/images-copy/client-image.jpg',
      position: 'Lead Developer, Amber Devs'
    }
  ];


  selectClient(index: number) {
    this.activeIndex = index;
  }

  getStars(rating: number): number[] {
    return Array(Math.round(rating)).fill(0);
  }
}