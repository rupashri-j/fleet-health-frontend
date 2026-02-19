import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EventsStore } from '../../../core/services/events-store';
import { debounceTime } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-search-panel',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './search-panel.html',
  styleUrl: './search-panel.css',
})
export class SearchPanel {
  form 

  constructor(private fb: FormBuilder, private store: EventsStore) {
    this.form = this.fb.group({
      vehicle: [''],
      code: [''],
      level: [''],
    });
    this.form.valueChanges
      .pipe(debounceTime(300))
      .subscribe((value: any) => this.store.setFilters(value));
  }
}
