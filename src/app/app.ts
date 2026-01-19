import { Component, signal } from '@angular/core';
import { HomeComponent } from "./pages/home.component/home.component";


@Component({
  selector: 'app-root',
  imports: [HomeComponent],
  template: '<app-home></app-home>',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ai-trip-planner-ui');
}
