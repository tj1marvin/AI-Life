import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';

@Component({
  selector: 'app-root',
  template: `
    <div class="d-flex flex-column min-vh-100 text-dark">
      <app-header></app-header>

      <main class="flex-grow-1 container my-4 my-md-5">
        <router-outlet></router-outlet>
      </main>

      <footer class="bg-body-tertiary border-top mt-auto">
        <div class="container py-4 text-center text-muted">
          <p>&copy; 2024 Local Market. All rights reserved.</p>
          <p class="small mt-1">
            Connecting communities, one purchase at a time.
          </p>
        </div>
      </footer>
    </div>
  `,
  imports: [RouterOutlet, HeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
