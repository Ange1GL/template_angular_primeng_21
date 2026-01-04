import { Component } from '@angular/core';
import { LoginFormComponent } from "../../components/login-form/login-form.component";
import { CommonModule } from '@angular/common';

import { ButtonModule } from "primeng/button";
import { LoaderScreenComponent } from '@/app/shared/components/loader-screen/loader-screen.component';
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, LoginFormComponent, ButtonModule, LoaderScreenComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {

}
