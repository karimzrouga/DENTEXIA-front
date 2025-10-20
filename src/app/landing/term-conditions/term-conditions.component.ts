import { Component } from '@angular/core';

@Component({
  selector: 'app-term-conditions',
  templateUrl: './term-conditions.component.html',
  styleUrls: ['./term-conditions.component.scss']
})
  
// Term & Condition Comoponent
export class TermConditionsComponent {
    currentYear: number = new Date().getFullYear(); 

    ngOnInit(): void {
   
    }
}
