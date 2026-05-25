import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-leistungen-karte',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './leistungen-karte.html',
  styleUrl: './leistungen-karte.scss',
})
export class LeistungenKarte {
  title = input.required<string>();
  description = input.required<string>();
  imageUrl = input.required<string>();
  iconUrl = input.required<string>();
  details = input.required<string>();

  isExpanded = false;

  toggleDetails() {
    this.isExpanded = !this.isExpanded;
  }
}
