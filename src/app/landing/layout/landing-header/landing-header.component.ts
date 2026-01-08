import { AuthenticationService } from 'src/app/core/services/auth.service';
// landing-header.component.ts
import { Component, HostListener, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

interface MenuItem {
  title: string;
  route: string;
}

@Component({
  selector: 'app-landing-header',
  templateUrl: './landing-header.component.html',
  styleUrls: ['./landing-header.component.scss']
})
export class LandingHeaderComponent implements OnInit {
  isScrolled = false;
  isMenuOpen = false;
  btn: string = "COMMANDER"
  menuItems: MenuItem[] = [
    { title: 'Accueil', route: '/' },
    { title: 'Services', route: '/services' },
    { title: 'Contact', route: '/contact' }
  ];

  private routerSubscription: any;

  constructor(private router: Router, private authenticationService: AuthenticationService) { }

  ngOnInit(): void {
    // Fermer le menu mobile lors de la navigation
    this.routerSubscription = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.closeMenu();
      }
    });

    if (this.authenticationService.isAuthenticated()) {
      this.btn = "MON COMPTE"
    } else {
      this.btn = "COMMANDER"
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled = scrollPosition > 50;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    // Fermer le menu lors du redimensionnement si on passe en mode desktop
    if (event.target.innerWidth > 992 && this.isMenuOpen) {
      this.closeMenu();
    }
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: any): void {
    // Fermer le menu si on clique à l'extérieur
    if (this.isMenuOpen &&
      !event.target.closest('.btn-menu') &&
      !event.target.closest('.mobile-menu-down')) {
      this.closeMenu();
    }
  }

  isActive(route: string): boolean {
    return this.router.url === route;
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    // Empêcher le défilement du body lorsque le menu est ouvert
    document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    // Désabonnement manuel pour éviter les fuites de mémoire
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }



}