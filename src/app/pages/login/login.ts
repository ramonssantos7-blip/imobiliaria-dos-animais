import { Component, inject, OnInit } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  private authService = inject(Auth);
  private router = inject( Router);

  loginForm = new FormGroup({
    email: new FormControl('', []),
    password: new FormControl('', [])
  })

  ngOnInit(): void {
    if (this.authService.estaLogado()) {
      this.router.navigate(['/admin/dashboard'])
    }
  }

  onSubmit() {
    const {email, password} =this.loginForm.getRawValue();

    this.authService.login(email!, password!).subscribe({
      next: () => this.router.navigate(['/admin/dashboard'])
    })
  }


}
