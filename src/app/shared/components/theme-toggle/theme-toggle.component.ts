import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sun, Moon, Monitor, LucideAngularModule } from 'lucide-angular';
import { Theme, ThemeService } from '../../services/theme-service';

@Component({
  selector: 'app-theme-toggle',
  imports: [CommonModule,LucideAngularModule],
  templateUrl: './theme-toggle.component.html',
  styleUrl: './theme-toggle.component.scss'
})
export class ThemeToggleComponent {
  themeService = inject(ThemeService);

  SunIcon = Sun;
  MoonIcon = Moon;
  MonitorIcon = Monitor;
  isDropdownOpen = false;
  themeOptions = [
    { value: 'light' as Theme, label: 'Light', icon: Sun },
    { value: 'dark' as Theme, label: 'Dark', icon: Moon },
    { value: 'system' as Theme, label: 'System', icon: Monitor }
  ];
  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }
  closeDropdown(): void {
    this.isDropdownOpen = false;
  }
  selectTheme(theme: Theme): void {
    this.themeService.setTheme(theme);
    this.closeDropdown();
  }
}
