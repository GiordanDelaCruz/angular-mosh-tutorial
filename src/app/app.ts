import { CoursesComponent } from './../courses/course.component';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Rating } from './rating/rating';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CoursesComponent, Rating], 
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('hello-world');
}
