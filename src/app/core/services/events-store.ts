import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, Observable } from 'rxjs';
import { debounceTime, switchMap, shareReplay } from 'rxjs/operators';
import { EventsApiService } from './events-api';

@Injectable({ providedIn: 'root' })
export class EventsStore {
  private filtersSubject = new BehaviorSubject<any>({});
  filters$ = this.filtersSubject.asObservable();

  events$!: Observable<any>;
  errorsPerVehicle$!: Observable<any>;
  topCodes$!: Observable<any>;
  criticalVehicles$!: Observable<any>;

  constructor(private api: EventsApiService) {
    this.events$ = this.filters$.pipe(
      debounceTime(300),
      switchMap(filters => this.api.getEvents(filters)),
      shareReplay(1)
    );

    this.errorsPerVehicle$ = this.api.getErrorsPerVehicle().pipe(shareReplay(1));
    this.topCodes$ = this.api.getTopCodes().pipe(shareReplay(1));
    this.criticalVehicles$ = this.api.getCritical().pipe(shareReplay(1));
  }

  

  setFilters(filters: any) {
    this.filtersSubject.next(filters);
  }
}
