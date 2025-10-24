import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { MainLayoutComponent } from './layout/main-layout.component';

export const routes: Routes = [
  // Route cho trang login, không dùng layout chung
  { path: 'login', component: LoginComponent },

  // Route cho layout chính và các trang con bên trong nó
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard], // Áp dụng guard để bảo vệ tất cả các trang con
    children: [
      { path: 'home', component: HomeComponent },
      { path: 'profile', component: ProfileComponent },
      // Mặc định chuyển hướng về trang home khi truy cập vào path rỗng
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },

  // Wildcard route để bắt các URL không hợp lệ và chuyển về trang home
  { path: '**', redirectTo: 'home' },
];
