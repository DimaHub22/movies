import {Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {debounceTime, distinctUntilChanged, fromEvent, map} from 'rxjs';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {

  @Output() searchChange = new EventEmitter<string>();
  @ViewChild('searchInput') searchInput!: ElementRef;
  @Input() clearSerch: EventEmitter<boolean> = new EventEmitter<boolean>()
  searchTerm = '';

  ngOnInit() {
    this.clearSerch.subscribe(data => {
      this.searchTerm = '';
    })
  }

  ngAfterViewInit() {
    fromEvent(this.searchInput.nativeElement, 'input')
      .pipe(
        map((event: any) => event.target.value),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(value => {
        this.searchChange.emit(value);
      });
  }

  onSearch() {
    this.searchChange.emit(this.searchTerm);
  }

  clearSearch() {
    this.searchTerm = '';
    this.searchChange.emit('');
  }


}
