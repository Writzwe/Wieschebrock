import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navigation-list',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './navigation-list.html',
  styleUrls: ['./navigation-list.scss'],
})
export class NavigationList {}
