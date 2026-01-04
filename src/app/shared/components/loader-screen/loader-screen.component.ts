import { LoaderService } from '@/app/core/service/loader.service';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ProgressSpinnerModule } from 'primeng/progressspinner';


@Component({
  selector: 'app-loader',
  templateUrl: './loader-screen.component.html',
  standalone: true,
  imports: [
    CommonModule,
    ProgressSpinnerModule
  ],

})
export class LoaderScreenComponent implements OnInit {
  loading = false;

  private readonly loaderService = inject(LoaderService);

  ngOnInit() {
    this.loaderService.loading$.subscribe(state => this.loading = state);
  }
}