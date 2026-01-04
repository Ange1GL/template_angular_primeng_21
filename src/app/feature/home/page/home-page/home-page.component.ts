import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProductService } from '../../service/product.service';
import { catchError, of, tap } from 'rxjs';
import { ErrorHandlerService } from '@/app/core/service/error-handler.service';
import { ResponseDTO } from '@/app/core/model/response.dto';
import { MessageService } from 'primeng/api';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {

  private readonly productService = inject(ProductService);

  private readonly errorHandlerServie = inject(ErrorHandlerService);


  private readonly messageService = inject(MessageService);

  onClick() {
    this.productService.create().pipe(
      tap(response => {
        this.messageService.add({
          severity: 'success',
          summary: 'Éxito',
          detail: "Producto creado correctamente"
        });
      }),
      catchError((err: HttpErrorResponse) => {
        this.errorHandlerServie.handleErrorMessages(err, this.messageService);
        return of(null);
      })
    ).subscribe();
  }
}
