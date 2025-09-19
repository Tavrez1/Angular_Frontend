import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-task-manager',
  imports: [CommonModule],
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.css'
})
export class TaskManager {
  tasks = [
    { name: 'Buy groceries', completed: true },
    { name: 'Clean the house', completed: false },
    { name: 'Pay bills', completed: true },
    { name: 'Walk the dog', completed: false }
  ];
}
