import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-resource-card',
  templateUrl: './resource-card.component.html',
  styleUrls: ['./resource-card.component.css']
})
export class ResourceCardComponent {
  @Input() resource!: any;

  @Output() openResource = new EventEmitter<void>();
  @Output() openGuide = new EventEmitter<void>();
}
