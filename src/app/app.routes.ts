import { Routes } from '@angular/router';
import { Dashboard } from './pages/admin/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Auth } from './services/auth';
import { PropertyForm } from './pages/admin/property-form/property-form';
import { PropertyList } from './pages/property-list/property-list';

export const routes: Routes = [
    {path: '', redirectTo: 'login', pathMatch: 'full'},
    {path: "login", component: Login},
    {path: "home", component: PropertyList},
    {
        path: "admin", children: [
            {path:"dashboard", component: Dashboard},
            {path: "propierty", component: PropertyForm},
            {path: "propierty/:id" , component:PropertyForm}
        ]
    }
];
