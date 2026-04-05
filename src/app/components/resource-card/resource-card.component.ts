import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-resource-card',
  templateUrl: './resource-card.component.html',
  styleUrls: ['./resource-card.component.css']
})
export class ResourceCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() type: 'url' | 'pdf' = 'url';
  @Input() link = '';
  @Input() completed = false;

  @Output() complete = new EventEmitter<void>();

  openResource(): void {
    if (!this.link) return;
    window.open(this.link, '_blank');
  }

  markAsCompleted(): void {
    this.complete.emit();
  }
}
