import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly THEME_KEY = 'app-theme';
  
  constructor() {
    // Apply theme on initialization
    this.applyStoredTheme();
  }

  toggleTheme(): void {
    const currentTheme = this.getCurrentTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
    localStorage.setItem(this.THEME_KEY, newTheme);
  }

  applyTheme(theme: 'light' | 'dark'): void {
    const body = document.body;
    
    if (theme === 'dark') {
      body.classList.add('dark-theme');
      body.classList.remove('light-theme');
    } else {
      body.classList.add('light-theme');
      body.classList.remove('dark-theme');
    }
  }

  getCurrentTheme(): 'light' | 'dark' {
    const savedTheme = localStorage.getItem(this.THEME_KEY);
    return savedTheme === 'dark' ? 'dark' : 'light';
  }

  private applyStoredTheme(): void {
    const theme = this.getCurrentTheme();
    this.applyTheme(theme);
  }
}