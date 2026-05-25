import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigationList } from './components/navigation-list/navigation-list';
import { Footer } from './components/footer/footer';
import { MobileNavigation } from './components/mobile-navigation/mobile-navigation';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigationList, Footer, MobileNavigation, MatSidenavModule, MatIconModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('meisterbetrieb-website');
}
