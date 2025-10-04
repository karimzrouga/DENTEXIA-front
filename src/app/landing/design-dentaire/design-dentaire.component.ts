import { Component } from '@angular/core';
import { Article } from 'src/app/core/models/Article';
import { ArticleService } from 'src/app/core/services/article.service';

@Component({
  selector: 'app-design-dentaire',
  templateUrl: './design-dentaire.component.html',
  styleUrls: ['./design-dentaire.component.scss']
})
export class DesignDentaireComponent {
  design: Article[] = []

  constructor(
    private articleService: ArticleService,
  ) {
  }

  ngOnInit(): void {
    this.loadservices()
  }

  loadservices() {
    this.articleService.getArticlesDesgin().subscribe({
      next: (data: Article[]) => {
        this.design = data;
      },
      error: (err) => {
        console.error(err);
      },

    });
  }
}
