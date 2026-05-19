import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CrudLayout } from '../../../../shared/components/crud-layout/crud-layout';
import { VentaForm } from '../../components/venta-form/venta-form';
import { VentasList } from '../../components/ventas-list/ventas-list';

@Component({
  selector: 'app-ventas-page',
  templateUrl: './ventas.html',
  styleUrls: ['./ventas.css'],
  standalone: true,
  imports: [CommonModule, CrudLayout, VentaForm, VentasList],
})
export class VentasPage {}
