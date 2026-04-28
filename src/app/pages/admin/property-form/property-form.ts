import { Component, inject, OnInit, signal } from '@angular/core';
import { ɵInternalFormsSharedModule, ReactiveFormsModule, FormBuilder, FormGroup } from "@angular/forms";
import { Property } from '../../../services/property';
import { ActivatedRoute, Router } from '@angular/router';
import { PropertyModel } from '../../../models/propriedades';
import { HttpErrorResponse } from '@angular/common/http';




@Component({
  selector: 'app-property-form',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './property-form.html',
  styleUrl: './property-form.css',
})
export class PropertyForm implements OnInit {
  private FormBuilder = inject(FormBuilder);
  private apiSErvice = inject(Property);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private itemId = signal<number | null>(null);

  formCadastro: FormGroup = this.FormBuilder.group({
    type: [''],
    address: [''],
    area: [''],
    price: [null],
    modality: [''],
    description: [''],
    status: [''],
  })

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.carregarDados(+id);
      this.itemId.set(+id);
    }
  }

  carregarDados(id: number) {
    this.apiSErvice.getByid(id).subscribe({
      next: (res: PropertyModel) => {
        this.formCadastro.patchValue({
          type: res.type,
          address: res.address,
          area: res.area,
          price: res.price,
          modality: res.modality,
          description: res.description,
          status: res.status,
        })
      },
      error: (err: HttpErrorResponse) => {
        console.warn(err)
      }
    })
  }

  envioDados(): void {
    const formData = this.formCadastro.value as PropertyModel;

    if (this.itemId()) {

      this.apiSErvice.update(this.itemId() as number, formData).subscribe({
        next: () => {
          alert('Cadastro atualizado com sucesso!');
          setTimeout(() => this.router.navigate(['/admin/dashboard']), 100);
        },

        error: (error: HttpErrorResponse) => {
          console.error(error.error)
        },


      })

    } else {

      this.apiSErvice.create(formData).subscribe({
        next: () => {
          alert('Cadastro realizado com sucesso!');
          setTimeout(() => this.router.navigate(['/admin/dashboard']), 100);
        },

        error: (error: HttpErrorResponse) => {
          console.error(error.error)
        },


      })
    }
  }
}
