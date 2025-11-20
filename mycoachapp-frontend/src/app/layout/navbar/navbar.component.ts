import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {

  menuOpen = false;

  mobileMenuOpen = false;

  toggleMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  menuItems = [
    { label: 'Home', path: '/home' },
    { label: 'Achievements', path: '/achievements' },
    { label: 'Transformations', path: '/transformations' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Book Training', path: '/book-training' },
    { label: 'About Me', path: '/about-me' },
    { label: 'Contact', path: '/contact' }
  ];

  labelTranslations: { [key: string]: string } = {
    'Home': 'Strona główna',
    'Achievements': 'Osiągnięcia',
    'Transformations': 'Transformacje',
    'Gallery': 'Galeria',
    'Book Training': 'Umów trening',
    'About Me': 'O mnie',
    'Contact': 'Kontakt'
  };





  closeMenu() {
    this.menuOpen = false;
  }

}
