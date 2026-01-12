import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Coustomerlist } from './coustomerlist/coustomerlist';

export const routes: Routes = [
  {path: '', component: Home},
  {path:'home',component:Home},
  {path:'contact',component:Contact},
  {path:'about',component:About},
  {path:'coustomerlist',component:Coustomerlist}
];
