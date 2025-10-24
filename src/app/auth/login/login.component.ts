import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  @ViewChild('username') username!: ElementRef<HTMLInputElement>;
  @ViewChild('password') password!: ElementRef<HTMLInputElement>;

  authService = inject(AuthService);
  errorMessage: string = '';

  onLogin() {
    const success = this.authService.login(
      this.username.nativeElement.value,
      this.password.nativeElement.value
    );
    if (!success) {
      this.errorMessage = 'Tên đăng nhập hoặc mật khẩu không đúng!';
    }
  }
}