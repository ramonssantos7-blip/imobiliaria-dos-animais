import { Component, inject, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Property } from '../../../services/property';
import { PropertyModel } from '../../../models/propriedades';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  private propertiesService = inject(Property);

  properties = signal<PropertyModel[]>([]);
  carregandoProperties = signal(true);

  ngOnInit(): void {
    this.carregarProperties()
  }

  deletar(id: number) {
    this.propertiesService.delete(id).subscribe(
      (res) => {
        this.carregarProperties()
      }
    )
  }
  carregarProperties() {
    this.propertiesService.getAll().subscribe({
      next: (res) => {
        this.properties.set(res);
        this.carregandoProperties.set(false);
        console.log(this.properties)
      }
    })
  }
}

