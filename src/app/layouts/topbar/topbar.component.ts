import { Component, Output, EventEmitter, Inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { AuthenticationService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';
import { User } from 'src/app/core/models/auth.models';
import { UserService } from 'src/app/core/services/UserService.service';


@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrls: ['./topbar.component.scss']
})
export class TopbarComponent {

  element: any;
  mode: string | undefined;
  user: User = new User();
  @Output() mobileMenuButtonClicked = new EventEmitter();

  constructor(@Inject(DOCUMENT) private document: any,
    private authService: AuthenticationService,
    private router: Router, private userService: UserService
  ) { }

  ngOnInit(): void {
    this.element = document.documentElement;
    this.userService.currentUser$.subscribe(user => {
      if (user) {
        this.user = user;

      }
    });
    /*
    const storedUser = localStorage.getItem('currentUser');
 
    if (storedUser) {
      this.user = JSON.parse(storedUser) as User;
    }
*/
  }

  windowScroll() {
    const scrollY = window.scrollY;
    const backToTop = document.getElementById('back-to-top');
    const topbar = document.getElementById('page-topbar');

    const scrolled = scrollY > 100;

    if (backToTop) {
      backToTop.style.display = scrolled ? "block" : "none";
    }

    if (topbar) {
      topbar.classList.toggle("topbar-shadow", scrolled);
    }
  }



  /**
* Topbar Light-Dark Mode Change
*/
  changeMode(mode: string) {
    this.mode = mode;
    if (mode == 'auto') {
      document.documentElement.setAttribute('data-bs-theme', 'light')
      document.documentElement.setAttribute('data-topbar', 'light');
      document.documentElement.classList.add('mode-auto')
    } else {
      document.documentElement.setAttribute('data-bs-theme', mode)
      document.documentElement.setAttribute('data-topbar', mode);
      document.documentElement.classList.remove('mode-auto')
    }
  }


  /**
   * Toggle the menu bar when having mobile screen
   */
  toggleMobileMenu(event: any) {
    document.querySelector('.hamburger-icon')?.classList.toggle('open')
    event.preventDefault();
    this.mobileMenuButtonClicked.emit();
  }

  /**
  * Fullscreen method
  */
  fullscreen() {
    document.body.classList.toggle('fullscreen-enable');
    if (
      !document.fullscreenElement && !this.element.mozFullScreenElement &&
      !this.element.webkitFullscreenElement) {
      if (this.element.requestFullscreen) {
        this.element.requestFullscreen();
      } else if (this.element.mozRequestFullScreen) {
        /* Firefox */
        this.element.mozRequestFullScreen();
      } else if (this.element.webkitRequestFullscreen) {
        /* Chrome, Safari and Opera */
        this.element.webkitRequestFullscreen();
      } else if (this.element.msRequestFullscreen) {
        /* IE/Edge */
        this.element.msRequestFullscreen();
      }
    } else {
      if (this.document.exitFullscreen) {
        this.document.exitFullscreen();
      } else if (this.document.mozCancelFullScreen) {
        /* Firefox */
        this.document.mozCancelFullScreen();
      } else if (this.document.webkitExitFullscreen) {
        /* Chrome, Safari and Opera */
        this.document.webkitExitFullscreen();
      } else if (this.document.msExitFullscreen) {
        /* IE/Edge */
        this.document.msExitFullscreen();
      }
    }
  }


  /**
   * Search Close Btn
   */
  closeBtn() {
    var searchOptions = document.getElementById("search-close-options") as HTMLAreaElement;
    var dropdown = document.getElementById("search-dropdown") as HTMLAreaElement;
    var searchInputReponsive = document.getElementById("search-options") as HTMLInputElement;
    dropdown.classList.remove("show");
    searchOptions.classList.add("d-none");
    searchInputReponsive.value = "";
  }



  /**
   * Logout the user
   */
  async logout() {
    await this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

}
