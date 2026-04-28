export interface PropertyModel {
id: number;
created_at?: Date | string;
updated_at?: Date | string;

type: string;
address: string;
area: number;
price: number;
modality: string;
description?: string;
status: string;
 
}



[]

// <div class="card shadow-sm">
//     <div class="card-body d-flex flex-colomn">
//         <div class="d-flex justify-content-between aling-items-start-mb-2">
//             <h5 class=" card-title mb-0">{{property().name}}</h5>
//             <span class="badge bg-info">{{property().type}}</span>
//         </div>
//         <h4 class="text-primary fw-bold">{{property().area}}</h4>
//         <p class="text-muted small">
//             <strong>Frequência</strong> {{property().weekly_frequency}}x por semana
//         </p>
//         <p class="card-text">{{property().description}}</p>
//         <button class="btn btn-primary w-100 mt-auto">Quero me MAtricular</button>

//     </div>
// </div>