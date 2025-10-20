import { Component } from '@angular/core';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
  
// Privacy Policy component
export class PrivacyPolicyComponent {
    // bread crumb items
      currentYear: number = new Date().getFullYear(); 

    ngOnInit(): void {
   
    }
}
