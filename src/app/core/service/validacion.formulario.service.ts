import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MessageService } from 'primeng/api';

@Injectable({
    providedIn: 'root',
})
export class ValidationFormularioService {
    private messages: string[] = [];

    constructor() { }

    validateForm<T extends FormGroup>(
        form: T,
        labels: Record<keyof T['controls'], string>
    ): boolean {
        this.messages = [];

        if (form.invalid) {
            form.markAllAsTouched();
            form.updateValueAndValidity();

            for (const key of Object.keys(form.controls) as (keyof T['controls'])[]) {
                const control = form.get(key as string);
                if (!control) continue;

                if (control.hasError('required')) {
                    this.messages.push(`El campo "${labels[key]}" es obligatorio.`);
                }

                if (key === 'email' && control.hasError('email')) {
                    this.messages.push('El correo electrónico ingresado no es válido.');
                }
            }

            return false;
        }

        return true;
    }

    showErrors(messageService: MessageService) {
        this.messages.forEach(msg => {
            messageService.add({
                severity: 'error',
                summary: 'Validación',
                detail: msg
            });
        });
    }

    getErrorsMessssage() {
        return this.messages;
    }
}