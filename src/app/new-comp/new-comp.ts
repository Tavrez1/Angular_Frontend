import { Component } from '@angular/core';
import { CommonModule} from '@angular/common';

@Component({
  selector: 'app-new-comp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './new-comp.html',
  styleUrl: './new-comp.css'
})
export class NewComp {
  // constructor() { this.name="Pixel"} 
  name: string = 'Samsung S23';
  isLoggedIn = true; 
  users = ["Alice", "Bob", "Charlie"];
}
