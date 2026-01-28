import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Education } from "./components/education/education";
import { Skills} from "./components/skills/skills";
import { Projects } from "./components/projects/projects";
import { Downloads } from "./components/downloads/downloads";
import { Contact } from "./components/contact/contact";

@Component({
  selector: 'app-root',
  imports: [Navbar, Home, About, Education, Skills, Projects, Downloads, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
