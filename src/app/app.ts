import { Component } from '@angular/core';
import { Names } from './names/names';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Names],
  templateUrl: './app.html'
})
export class App {}