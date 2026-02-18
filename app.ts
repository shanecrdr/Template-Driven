import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { ReactiveDemo } from './reactive-demo/reactive-demo';

@Component({
  selector: 'app-root',
  standalone: true,

  imports: [RouterOutlet, ReactiveDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'reactive-form';
}
