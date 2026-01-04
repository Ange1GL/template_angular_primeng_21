import { Injectable } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ResponseDTO } from '../model/response.dto';





@Injectable({
  providedIn: 'root'
})
export class ErrorHandlerService {
  constructor(private messageService: MessageService) { }

  handleError(error: HttpErrorResponse) {

    let customError: ResponseDTO<null> = {
      data: null,
      responseMessage: "",
      errorList: []
    };

    if (error.error instanceof ErrorEvent) {
      customError = {
        data: null,
        responseMessage: "",
        errorList: [
          {
            errorCode: 0,
            errorMessage: error.error.message || 'Error desconocido en el cliente',
            errorSource: 'client'
          }
        ]
      };
    } else if (error.error && error.error.errorList) {
      customError = {
        data: null,
        responseMessage: "",
        errorList: error.error.errorList
      };
    } else {
      customError = {
        data: null,
        responseMessage: 'No se pudo realizar la acción, ocurrió un error en el servidor',
        errorList: [
          {
            errorCode: error.status || 500,
            errorMessage: 'No se pudo realizar la acción, ocurrió un error en el servidor',
            errorSource: 'server'
          }
        ]
      };
    }

    return throwError(() => customError);
  }


  handleErrorMessages(error: HttpErrorResponse, messageService: MessageService) {

    const customError = error.error as ResponseDTO<null>;

    if (customError) {
      customError.errorList.forEach(err => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: err.errorMessage
        });
      });
    }
    else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Ocurrió un error inesperado'
      });
    }
  }
}