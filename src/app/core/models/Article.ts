import { Section } from "./Section";

export interface Article {
  id: number;
  titre: string;
  soustitre: string;
  description: string;
  media: string [];       
  type: Section;         
  dateCreated: string;   
  lastUpdated: string;   
}
