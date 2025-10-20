import { Media } from "./Media";


export interface Commande {
  id: number;
  description: string;
  ref: string;
  facture: any;
  files_in: Media[];
  files_out: Media[];
  prix: number;
  status: "EN_ATTENTE" |"ACCEPTEE" |"EN_COURS" |"REFUSEE" |"EN_ATTENTE_PAIEMENT" |"TERMINEE"
  dateCreated: string;
  lastUpdated: string;
  clientdto: any
  type: boolean;
  typeCommande: number;
  client: number;
  typename: string;
}
