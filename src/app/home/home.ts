import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  standalone: false,
})
export class Home {
  selectedSection: string | null = null;

  selectSection(section: string) {
    this.selectedSection = section;
  }

  goBack() {
    this.selectedSection = null;
  }
}
