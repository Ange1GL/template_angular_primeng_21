import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@/environments/environment';
import { CreateProductRequestDto } from '../model/create-product.request.dto';

@Injectable({ providedIn: 'root' })
export class ProductService {

    private readonly url = environment.apiUrl
    private readonly httpCliente = inject(HttpClient);



    create() {
        const request: CreateProductRequestDto = {
            name: 'Sample Product',
            price: 100,
            stock: 50
        }

        return this.httpCliente.post(`${this.url}/products`, request);
    }



}