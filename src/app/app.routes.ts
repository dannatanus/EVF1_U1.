import { Routes } from '@angular/router';

// Las rutas NO deben tener ".component" ni ".ts"
import { HomeComponent } from './home/home';
import { ContactoComponent } from './contacto/contacto';
import { SobreMiComponent } from './sobre-mi/sobre-mi';
import { MisHabilidadesComponent } from './mis-habilidades/mis-habilidades';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'contacto', component: ContactoComponent },
    { path: 'sobre-mi', component: SobreMiComponent },
    { path: 'mis-habilidades', component: MisHabilidadesComponent }
];