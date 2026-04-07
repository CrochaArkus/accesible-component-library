import { Component, ElementRef, Input, signal, ViewChild } from '@angular/core';

@Component({
  selector: 'ui-navbar',
  standalone: true,
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
})
export class Navbar {
  @Input() options: { title: string, url: string }[] = [];
  @Input() menuOpen = signal(false);

  @ViewChild('toggleBtn') toggleBtnRef!: ElementRef<HTMLButtonElement>;
  @ViewChild('menuEl') menuElRef!: ElementRef<HTMLUListElement>;

  toggleMenu() {
    this.menuOpen.update(v => !v);
    if (this.menuOpen()) {
      setTimeout(() => {
        const first = this.menuElRef?.nativeElement.querySelector<HTMLAnchorElement>('a');
        first?.focus();
      });
    }
  }

  handleMenuKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.menuOpen.set(false);
      setTimeout(() => this.toggleBtnRef?.nativeElement.focus());
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const links = Array.from(
        this.menuElRef.nativeElement.querySelectorAll<HTMLAnchorElement>('a')
      );
      const current = links.indexOf(document.activeElement as HTMLAnchorElement);
      const next = event.key === 'ArrowDown'
        ? Math.min(current + 1, links.length - 1)
        : Math.max(current - 1, 0);
      links[next]?.focus();
    }
  }
}