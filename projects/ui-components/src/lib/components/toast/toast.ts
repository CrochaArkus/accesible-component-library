import { Component } from '@angular/core';

@Component({
  selector: 'ui-toast',
  standalone: true,
  templateUrl: './toast.html',
  styleUrls: ['./toast.scss']
})
export class ToastComponent {

  message = '';
  visible = false;

  show(msg: string) {
    this.message = msg;
    this.visible = true;

    setTimeout(() => {
      this.visible = false;
    }, 3000);

  }
}
