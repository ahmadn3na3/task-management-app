import { Component, OnInit } from '@angular/core';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Task Management System';
  currentYear = new Date().getFullYear();
  
  constructor(public themeService: ThemeService) {}

  ngOnInit(): void {
    // Initialization logic if needed
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}