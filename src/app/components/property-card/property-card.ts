import { Component, input } from '@angular/core';
import { PropertyModel } from '../../models/propriedades';

@Component({
  selector: 'app-property-card',
  imports: [],
  templateUrl: './property-card.html',
  styleUrl: './property-card.css',
})
export class PropertyCard {
  matricular() {
    alert(this.property().description)
  }
  property = input.required<PropertyModel>();
}


