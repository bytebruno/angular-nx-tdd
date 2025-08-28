import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'angular-nx-tdd-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [RouterModule],
})
export class AppComponent {
  title = 'angular-nx-tdd';
}
