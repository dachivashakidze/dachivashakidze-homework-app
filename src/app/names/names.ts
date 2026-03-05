import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-names',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './names.html',
  styleUrl: './names.css'
})
export class Names {

  MyName: string[] = ['Dachi', 'Nika', 'Gio'];   // array

  newName: string = '';

  addName() {
    if (this.newName.trim() !== '') {
      this.MyName.push(this.newName);
      this.newName = '';
    }
  }

}