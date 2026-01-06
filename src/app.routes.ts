import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { ToolDetailComponent } from './components/tool-detail.component';
import { SitemapComponent } from './components/sitemap.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'sitemap', component: SitemapComponent },
  { path: ':slug', component: ToolDetailComponent },
  { path: '**', redirectTo: '' }
];