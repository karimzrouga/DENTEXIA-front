import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Article } from 'src/app/core/models/Article';
import { ArticleService } from 'src/app/core/services/article.service';

@Component({
  selector: 'app-services',

  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements AfterViewInit {
  leftFaqItems: any[] = [];
  rightFaqItems: any[] = [];
  services: Article[] = []
  @ViewChild('video', { static: false }) videoRef!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    const video = this.videoRef.nativeElement;
    video.muted = true;
    video.autoplay = true;
    video.play().catch(err => console.warn('Autoplay bloqué :', err));
  }
  constructor(
    private articleService: ArticleService,
  ) {
  }

  ngOnInit(): void {
    this.initializeFaqItems();
    this.loadservices()
  }
  loadservices() {
    this.articleService.getArticlesService().subscribe({
      next: (data: Article[]) => {
        this.services = data;
      },
      error: (err) => {
        console.error(err);
      },

    });
  }

  initializeFaqItems(): void {
    const allFaqItems: any[] = [
      {
        id: 1,
        question: 'Que fait Prothéon ?',
        answer: 'Nous concevons et fabriquons des dispositifs dentaires numériques de haute précision.',
        isOpen: false
      },
      {
        id: 2,
        question: 'Qu’est-ce que le design numérique ?',
        answer: 'C’est la conception assistée par ordinateur pour créer des modèles précis et personnalisés.',
        isOpen: false
      },
      {
        id: 3,
        question: 'Pourquoi choisir Prothéon ?',
        answer: 'Nous combinons expertise technique et équipements de pointe pour un résultat optimal.',
        isOpen: false
      },
      {
        id: 4,
        question: 'Quels services proposez-vous ?',
        answer: 'Design numérique, fabrication de pièces dentaires et accompagnement complet des clients.',
        isOpen: false
      },
      {
        id: 5,
        question: 'Quels types de produits fabriquez-vous ?',
        answer: 'Couronnes, bridges, guides chirurgicaux et autres dispositifs personnalisés.',
        isOpen: false
      },
      {
        id: 6,
        question: 'Quels matériaux utilisez-vous ?',
        answer: 'Céramique, résine et alliages métalliques biocompatibles selon les besoins.',
        isOpen: false
      },
      {
        id: 7,
        question: 'Quels secteurs couvrez-vous ?',
        answer: 'Laboratoires dentaires, cliniques et praticiens spécialisés dans l’implantologie et l’orthodontie.',
        isOpen: false
      }
    ];


    // Split items between left and right columns
    this.leftFaqItems = allFaqItems.slice(0, 3);
    this.rightFaqItems = allFaqItems.slice(3);
  }

  toggleFaqItem(item: any): void {
    // Close all other items (optional - remove if you want multiple items open)
    // this.closeAllFaqItems();

    // Toggle the clicked item
    item.isOpen = !item.isOpen;
  }

  // Optional: Method to close all FAQ items
  closeAllFaqItems(): void {
    this.leftFaqItems.forEach(item => item.isOpen = false);
    this.rightFaqItems.forEach(item => item.isOpen = false);
  }
}