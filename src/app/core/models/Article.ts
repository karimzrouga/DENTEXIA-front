import { Media } from "./Media";
import { Section } from "./Section";

export interface Article {
  id: number;
  titre: string;
  soustitre: string;
  description: string;
  media: Media [];       
  type: Section;         
  dateCreated: string;   
  lastUpdated: string;   
}
