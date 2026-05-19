import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VentasService } from '../../services/ventas.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-ventas-list',
  templateUrl: './ventas-list.html',
  styleUrls: ['./ventas-list.css'],
  standalone: true,
  imports: [CommonModule],
})
export class VentasList implements OnInit {
  ventas: any[] = [];
  private sub: Subscription | null = null;

  constructor(private ventasService: VentasService) {}

  async ngOnInit() {
    // Subscribe to ventas observable to update list on new ventas
    this.sub = this.ventasService.ventas$.subscribe((v) => (this.ventas = v));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
