import { Component } from '@angular/core';
import { HighlightText } from '../highlight-text';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [HighlightText,CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product {
  products = ['iPhone 15', 'Samsung S24', 'Pixel 8'];
}
