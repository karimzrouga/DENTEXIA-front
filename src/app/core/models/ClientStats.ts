export interface ClientStats {

  totalClients: number;
  comptesDesactives: number;
  plusActif: { nom: string; prenom: string; nbCommandes: number; email: string };
  moinsActif: { nom: string; prenom: string; nbCommandes: number; email: string };
}