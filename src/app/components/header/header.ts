import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  @Input() showBackButton = false;
  @Output() onBack = new EventEmitter<void>();

  readonly title = 'Gestión del Fundo';
  readonly subtitle = 'Administra clientes, productos y trabajadores';

  goBack() {
    this.onBack.emit();
  }
}
