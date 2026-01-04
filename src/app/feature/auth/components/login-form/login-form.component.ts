import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from "primeng/button";

import { InputTextModule } from "primeng/inputtext";
import { AuthService } from '../../service/auth.service';
import { ValidationFormularioService } from '@/app/core/service/validacion.formulario.service';
import { MessageService } from 'primeng/api';
import { catchError, of, tap } from 'rxjs';
import { ErrorHandlerService } from '@/app/core/service/error-handler.service';
import { ToastModule } from 'primeng/toast';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';



interface FormInputs {
  email: FormControl<string>
  password: FormControl<string>
}

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    ToastModule,
  
  ],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.css',
  
})
export class LoginFormComponent implements OnInit {


  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly validationForm = inject(ValidationFormularioService)
  private readonly messageService = inject(MessageService);
  private readonly errorHandlerService = inject(ErrorHandlerService);
  private readonly router = inject(Router);
  form!: FormGroup<FormInputs>;

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm() {
    this.form = this.fb.group({
      email: this.fb.control<string>({ value: '', disabled: false }, { validators: [Validators.required] }),
      password: this.fb.control<string>({ value: '', disabled: false }, { validators: [Validators.required] }),
    })
  }


  onSubmit() {

    if (!this.validateForm()) return;
    const formValue = this.form.getRawValue();
    this.authService.login({ email: formValue.email, password: formValue.password }).pipe(
      tap(res => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: res.responseMessage
        });
        this.router.navigate(['/home']);
      }),
      catchError((error: HttpErrorResponse) => {
        this.errorHandlerService.handleErrorMessages(error, this.messageService);
        console.log(error);
        console.log('Error en login-form.component.ts');
        return of(null);
      })
    ).subscribe();
  }



  private validateForm(): boolean {
    const labels = {
      email: 'Correo Electrónico',
      password: 'Contraseña'
    }

    const isValid = this.validationForm.validateForm(this.form, labels);
    if (!isValid) {
      this.validationForm.showErrors(this.messageService);
      return isValid
    }
    return isValid;
  }

}
