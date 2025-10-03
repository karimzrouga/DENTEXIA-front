import { Component } from '@angular/core';

@Component({
  selector: 'app-services',

  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent {
  leftFaqItems: any[] = [];
  rightFaqItems: any[] = [];
  services = [
    {
      title: "Dentisterie esthétique",
      url: "assets/landing/image.jpg",
      description: "Améliorez l'apparence de votre sourire grâce à des techniques modernes. \n"
        + "Corrigez les imperfections comme la couleur, la forme ou l’alignement. \n"
        + "Un sourire plus éclatant pour plus de confiance."
    },
    {
      title: "Dentisterie pédiatrique",
      url: "assets/landing/image.jpg",
      description: "Des soins dentaires adaptés aux enfants dans une ambiance rassurante. \n"
        + "Prévention, suivi et traitements doux dès le plus jeune âge. \n"
        + "Pour une santé bucco-dentaire optimale dès l’enfance."
    },
    {
      title: "Implants dentaires",
      url: "assets/landing/image2.jpg",
      description: "Remplacez vos dents manquantes par des implants solides et durables. \n"
        + "Une solution esthétique et fonctionnelle proche de la dent naturelle. \n"
        + "Retrouvez confort et confiance au quotidien."
    },
    {
      title: "Orthodontie",
      url: "assets/landing/image3.jpg",
      description: "Corrigez l’alignement de vos dents et de votre mâchoire. \n"
        + "Des traitements modernes, discrets et efficaces. \n"
        + "Un sourire harmonieux pour une meilleure santé bucco-dentaire."
    },
    {
      title: "Blanchiment des dents",
      url: "assets/landing/image4.jpg",
      description: "Éclaircissez la teinte de vos dents en toute sécurité. \n"
        + "Un traitement rapide et efficace pour un sourire éclatant. \n"
        + "Boostez votre confiance avec des dents plus blanches."
    },
    {
      title: "Chirurgie buccale",
      url: "assets/landing/image.jpg",
      description: "Interventions spécialisées pour extractions ou corrections dentaires. \n"
        + "Pratiquées avec précision et dans le confort du patient. \n"
        + "Des soins adaptés à vos besoins complexes."
    },
  ];


  constructor() { }

  ngOnInit(): void {
    this.initializeFaqItems();
  }

  initializeFaqItems(): void {
    const allFaqItems: any[] = [
      {
        id: 1,
        question: 'Que fait DENTEXIA ?',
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
        question: 'Pourquoi choisir DENTEXIA ?',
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