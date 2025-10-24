import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Sử dụng signal để quản lý trạng thái đăng nhập
  isLoggedIn = signal<boolean>(false);

  constructor(private router: Router) {
    // Kiểm tra trạng thái đăng nhập từ localStorage khi service được khởi tạo
    // Lưu ý: Logic này chỉ chạy ở phía client
    if (typeof localStorage !== 'undefined') {
      const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
      this.isLoggedIn.set(loggedIn);
    }
  }

  login(username: string, password: string): boolean {
    // Logic xác thực thực tế sẽ ở đây (gọi API,...)
    // Ở đây chúng ta giả lập là đăng nhập thành công
    if (username === 'admin' && password === '123') {
      localStorage.setItem('isLoggedIn', 'true');
      this.isLoggedIn.set(true);
      this.router.navigate(['/home']); // Chuyển hướng đến trang home
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.isLoggedIn.set(false);
    this.router.navigate(['/login']); // Chuyển hướng về trang login
  }
}