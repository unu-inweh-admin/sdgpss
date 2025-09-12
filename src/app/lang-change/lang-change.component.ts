// src/app/lang-change/lang-change.component.ts
import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { LanguageDirectionService } from '../_services/language-direction.service';
import 'rxjs/add/operator/filter';

@Component({
  selector: 'lang-change',
  templateUrl: './lang-change.component.html',
  styleUrls: ['./lang-change.component.css'],
})
export class LangChangeComponent implements OnInit {
  url = '';
  username = '';
  currentLang = 'en';

  constructor(
    private router: Router,
    private directionService: LanguageDirectionService
  ) {
    router.events
      .filter((event): event is NavigationEnd => event instanceof NavigationEnd)
      .subscribe((event: NavigationEnd) => {
        console.log(`Navigation to URL: ${event.url}`); // Debug log
        this.url = event.url;
        this.updateCurrentLanguage();
      });
  }

  ngOnInit() {
    if (localStorage.getItem('currentUserId')) {
      this.username = JSON.parse(localStorage.getItem('currentUserId')!).username;
    }
    this.url = this.router.url;
    console.log(`Initial URL: ${this.url}`); // Debug log
    this.updateCurrentLanguage();
  }

  private updateCurrentLanguage() {
    console.log(`Processing URL for language detection: ${window.location.pathname}`); // Debug log
    const lang = this.getLanguageFromUrl();
    console.log(`Detected language from URL: ${lang}`); // Debug log
    this.currentLang = lang;
    this.directionService.setLanguage(lang);
  }

  private getLanguageFromUrl(): string {
    // Use window.location.pathname to get the path after the hostname and port
    const path = window.location.pathname;
    console.log(`Cleaned path for detection: ${path}`); // Debug log

    // Split the path into segments and filter out empty ones
    const segments = path.split('/').filter(segment => segment && segment.length > 0);
    console.log(`URL segments: ${segments}`); // Debug log

    // The first segment (index 0) should be the language
    const lang = segments[0] || 'en'; // Use the first segment as the language, fallback to 'en'
    console.log(`Extracted language segment: ${lang}`); // Debug log

    // Validate against known languages
    if (['fr', 'es', 'pt', 'ko', 'ar', 'en'].includes(lang)) {
      return lang;
    }
    return 'en'; // Default to 'en' if no match
  }
}