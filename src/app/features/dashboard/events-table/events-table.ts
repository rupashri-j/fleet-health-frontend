import { Component } from '@angular/core';
import { EventsStore } from '../../../core/services/events-store';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-events-table',
  imports: [CommonModule],
  templateUrl: './events-table.html',
  styleUrl: './events-table.css',
})
export class EventsTable {
   events$;
  constructor(private store: EventsStore) {
     this.events$ = this.store.events$;
  }
 

}
