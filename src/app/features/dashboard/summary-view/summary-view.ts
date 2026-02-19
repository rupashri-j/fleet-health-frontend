import { Component } from '@angular/core';
import { EventsStore } from '../../../core/services/events-store';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-summary-view',
  imports: [FormsModule,ReactiveFormsModule,CommonModule],
  templateUrl: './summary-view.html',
  styleUrl: './summary-view.css',
})
export class SummaryView {
  errorsPerVehicle$;
  topCodes$;
  critical$;

  constructor(private store: EventsStore) {
    this.errorsPerVehicle$ = this.store.errorsPerVehicle$;
    this.topCodes$ = this.store.topCodes$;
    this.critical$ = this.store.criticalVehicles$;
  }
}
