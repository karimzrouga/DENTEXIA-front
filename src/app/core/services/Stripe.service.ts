import { EventSourcePolyfill } from 'event-source-polyfill';
import { AuthenticationService } from './auth.service';
import { Injectable, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import { GlobalComponent } from 'src/app/global-component';

export interface StripeRequest {
  commandRef: string;
  amount: number;
}

export interface StripeResponse {
  clientSecret: string;
  message: string;
}
export interface PaymentSuccessRequest {
  commandeId: number;
  paymentIntentId: string;
  status: string;
  amount: number;
}
@Injectable({ providedIn: 'root' })
export class StripeService {
  private apiUrl = `${GlobalComponent.API_URL}payments`;

  constructor(private http: HttpClient, private zone: NgZone, private authenticationService: AuthenticationService) { }

  createPaymentIntent(request: StripeRequest): Observable<StripeResponse> {
    return this.http.post<StripeResponse>(`${this.apiUrl}/create-payment-intent`, request);
  }

  async loadStripe(): Promise<Stripe | null> {
    return await loadStripe(GlobalComponent.STRIPE_PUBLIC_KEY); // clé publique Stripe
  }

  confirmPaymentSuccess(paymentData: PaymentSuccessRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/confirm-payment`, paymentData);
  }

  subscribeToCommande(
    commandeId: number,
    callback: (status: string) => void
  ): EventSource {
    const url = `${GlobalComponent.API_URL}notifications/subscribe/${commandeId}`;

    const eventSource = new EventSourcePolyfill(url, {
      headers: {
        'Authorization': `Bearer ${this.authenticationService.getAccessToken()}`
      }
    });

    eventSource.addEventListener('payment-status', (event: any) => {
      this.zone.run(() => {
        const status = event.data;
        callback(status);
      });
    });

    eventSource.onerror = (err: any) => {
      console.error('Erreur SSE :', err);
      eventSource.close();
    };

    return eventSource;
  }
}