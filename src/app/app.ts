import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NewComp } from './new-comp/new-comp';
import { TaskManager } from './task-manager/task-manager';
import { Product } from './product/product';
import { HighlightText } from './highlight-text';
import { ServiceCompTest } from './service-comp-test/service-comp-test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NewComp,TaskManager,Product,HighlightText,ServiceCompTest],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-project');
}
