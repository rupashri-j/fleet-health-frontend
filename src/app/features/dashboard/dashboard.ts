import { Component } from '@angular/core';
import { EventsTable } from './events-table/events-table';
import { SearchPanel } from './search-panel/search-panel';
import { SummaryView } from './summary-view/summary-view';

@Component({
  selector: 'app-dashboard',
  imports: [EventsTable,SearchPanel,SummaryView],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
