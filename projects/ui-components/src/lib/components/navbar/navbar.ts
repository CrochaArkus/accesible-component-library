import { Component, signal } from '@angular/core';

@Component({
  selector: 'ui-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class Navbar {
  menuOpen = signal(false);

  toggleMenu() {
    this.menuOpen.update(v => !v);
  }

  handleToggleKey(event: KeyboardEvent) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggleMenu();
    }
  }

  handleMenuKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.menuOpen.set(false);
    }
  }

}