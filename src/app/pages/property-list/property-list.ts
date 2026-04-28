import { Component, inject, OnInit, signal } from '@angular/core';
import { Property } from '../../services/property';
import { PropertyCard } from "../../components/property-card/property-card";
import { PropertyModel } from '../../models/propriedades';

@Component({
  selector: 'app-property-list',
  imports: [PropertyCard],
  templateUrl: './property-list.html',
  styleUrl: './property-list.css',
})
export class PropertyList implements OnInit {

  private propertiesService = inject(Property);

  properties = signal<PropertyModel[]>([]);
  carregandoProperties = signal(true);

  ngOnInit(): void {
    this.propertiesService.getAll().subscribe({
      next: (res) => {
         this.properties.set(res);
         this.carregandoProperties.set(false);
        console.log(this.properties);
       }
    })
  }

}
