import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HostListener } from '@angular/core';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-navbar',
  imports: [
    // RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  activeSection = '';
  username: string | null = null;

  ngOnInit() {
    this.onScroll();
    // this.setName();


    // const user = localStorage.getItem('name');
    // if (user) {
    //   this.username = user;
    // }
  }

  @HostListener('window:scroll', [])
  onScroll() {
    const sections = ['home', 'services', 'about', 'contact', 'pricing', 'footer'];

    for (const id of sections) {
      const section = document.getElementById(id);
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom >= 50) {
          this.activeSection = id;
          return;
        }
      }
    }

    this.activeSection = '';

    this.isScrolled = window.scrollY > 200;

  }

  isScrolled = false;

  setName() {
    localStorage.setItem('name', 'laiba')
  }
  getName() {
    localStorage.getItem('name')
  }


}