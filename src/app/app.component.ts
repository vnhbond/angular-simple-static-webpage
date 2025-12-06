import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HospitalPageComponent } from "./hospital-page/hospital-page.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HospitalPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'dileep';
}
