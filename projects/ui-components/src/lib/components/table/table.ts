import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-table',
  standalone: true,
  templateUrl: './table.html',
  styleUrls: ['./table.scss']
})
export class TableComponent {

  @Input() columns: { key: string; label: string }[] = [];
  @Input() data: any[] = [];
  @Input() pageSize = 5;

  currentPage = 1;
  sortKey = '';
  sortDir: 'asc' | 'desc' = 'asc';

  get paginatedData() {
    let sorted = [...this.data];

    if (this.sortKey) {
      sorted.sort((a, b) => {
        const valA = a[this.sortKey];
        const valB = b[this.sortKey];
        return this.sortDir === 'asc'
          ? valA > valB ? 1 : -1
          : valA < valB ? 1 : -1;
      });
    }

    const start = (this.currentPage - 1) * this.pageSize;
    return sorted.slice(start, start + this.pageSize);

  }

  sort(key: string) {
    if (this.sortKey === key) {
      this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortKey = key;
      this.sortDir = 'asc';
    }
  }

  totalPages() {
    return Math.ceil(this.data.length / this.pageSize) || 1;
  }
}
