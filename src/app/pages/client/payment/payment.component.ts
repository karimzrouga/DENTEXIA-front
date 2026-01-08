import { Component, OnDestroy, OnInit } from '@angular/core';
import { Commande } from 'src/app/core/models/commande.models';
import { CommandeService } from 'src/app/core/services/commande.service';
import { ToastrService } from 'ngx-toastr';
import { Stripe, StripeCardElement, StripeElements } from '@stripe/stripe-js';
import { StripeService } from 'src/app/core/services/Stripe.service';
import { set } from 'lodash';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.scss'],
})
export class PaymentComponent implements OnInit, OnDestroy {
  commandeId!: number;
  commandeDetail: Commande | null = null;
  stripe!: Stripe | null;
  elements!: StripeElements;
  card!: StripeCardElement;
  private eventSource?: EventSource;
  isLoading: boolean = false;

  constructor(
    private stripeService: StripeService,
    private commandeService: CommandeService,
    private toastr: ToastrService,
    private router: Router
  ) { }

  async ngOnInit(): Promise<void> {
    this.commandeId = Number(window.location.pathname.split('/').pop());
    this.loadCommandeDetail();
    this.stripe = await this.stripeService.loadStripe();
    this.elements = this.stripe!.elements();
    this.card = this.elements.create('card');
    this.card.mount('#card-element');
  }

  loadCommandeDetail(): void {
    this.commandeService.getCommandeById(this.commandeId).subscribe({
      next: (data) => (this.commandeDetail = data),
      error: () => this.toastr.error('Impossible de charger la commande'),
    });
  }

  async pay(): Promise<void> {
    if (!this.commandeDetail || !this.stripe) {
      this.isLoading = false;
      return;
    }

    this.isLoading = true;
    // Crée PaymentIntent côté backend
    this.stripeService.createPaymentIntent({
      commandRef: this.commandeDetail.ref,
      amount: this.commandeDetail.prix
    }).subscribe(async (res) => {
      // Initialiser Stripe Elements


      const { paymentIntent, error } = await this.stripe!.confirmCardPayment(res.clientSecret, {
        payment_method: { card: this.card }
      });

      if (error) {
        this.toastr.error(error.message || 'Erreur paiement');
        this.isLoading = false;
      } else if (paymentIntent?.status === 'succeeded') {
        this.eventSource = this.stripeService.subscribeToCommande(this.commandeDetail!.id, (status) => {
          if (status === 'TERMINEE') {
            this.isLoading = false;
            this.toastr.success('Paiement réussi !');
            this.router.navigate(['/client']);
          }
        });
      }


    });
  }
  ngOnDestroy(): void {
    this.eventSource?.close();
  }
}
