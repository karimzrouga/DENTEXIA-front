import { Section } from "./Section";

export interface Media {
  id ?: number;
  fileName: string;
  soustitre: string;
  fileType: string;
  size: number;       
  type: Section;         
  data: any;   
}
