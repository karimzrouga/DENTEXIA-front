import { Article } from 'src/app/core/models/Article';
import { Component, OnInit } from '@angular/core';
import { ArticleService } from '../core/services/article.service';
import { Section } from '../core/models/Section';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss']
})
export class LandingComponent implements OnInit {

  introarticle!: Article;
  produitArticle!: Article;
  designArticles: Article[] = [];
  isLoading = true;
  images = [
    'assets/landing/image3.jpg',
    'assets/landing/image4.jpg',
    'assets/landing/image2.jpg',
    'assets/landing/image.jpg',
  ];
  currentIndex = 0;

  constructor(private articleService: ArticleService) { }

  ngOnInit(): void {
    this.articleService.getArticlesHome().subscribe({
      next: (data) => {
        for (const item of data) {
          if (item.type === Section.ACCUEIL_SECTION1) {
            this.introarticle = item;
          } else if (item.type === Section.ACCUEIL_SECTION2) {
            this.produitArticle = item;
          } else if (item.type === Section.ACCUEIL_SECTION3) {
            this.designArticles.push(item)
          }
        }
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des articles', err);
        this.isLoading = false;
      }
    });
  }


  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  goTo(index: number): void {
    if (index >= 0 && index < this.images.length) {
      this.currentIndex = index;
    }
  }

  getImageSrc(media: any): string {

    return `data:${media.fileType};base64,${media.data}`;
  }

}
