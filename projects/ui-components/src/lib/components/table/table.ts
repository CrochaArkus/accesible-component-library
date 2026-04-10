import { Component, Input } from '@angular/core';

@Component({
  selector: 'ui-table',
  standalone: true,
  templateUrl: './table.html',
  styleUrls: ['./table.scss']
})
export class TableComponent {

  @Input() columns: { key: string; label: string }[] = [];
  @Input() data: Record<string, unknown>[] = [];
  @Input() pageSize = 5;
  @Input() caption = '';

  readonly captionId = `table-caption-${Math.random().toString(36).slice(2)}`;

  currentPage = 1;
  sortKey = '';
  sortDir: 'asc' | 'desc' = 'asc';

  get paginatedData() {
    const sorted = [...this.data];

    if (this.sortKey) {
      sorted.sort((a, b) => {
        const valA = a[this.sortKey] as string | number;
        const valB = b[this.sortKey] as string | number;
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

  getAriaSort(key: string): 'ascending' | 'descending' | 'none' {
    if (this.sortKey !== key) return 'none';
    return this.sortDir === 'asc' ? 'ascending' : 'descending';
  }

  getSortIcon(key: string): string {
    if (this.sortKey !== key) return '↕';
    return this.sortDir === 'asc' ? '↑' : '↓';
  }

  totalPages() {
    return Math.ceil(this.data.length / this.pageSize) || 1;
  }

  prevPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  nextPage() {
    if (this.currentPage < this.totalPages()) this.currentPage++;
  }
}
