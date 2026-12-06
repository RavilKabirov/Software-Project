import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let app: App;

  beforeEach(async () => {
    window.localStorage.clear();
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockReturnValue(new Promise<void>(() => undefined));
    vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => undefined);
    vi.spyOn(HTMLMediaElement.prototype, 'load').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    app = fixture.componentInstance;
    fixture.detectChanges(false);
    await fixture.whenStable();
    fixture.detectChanges(false);
  });

  afterEach(() => vi.restoreAllMocks());

  it('creates the app', () => expect(app).toBeTruthy());
  it('renders the translated landing title', () => expect(fixture.nativeElement.querySelector('.landing-hero h1')?.textContent).toContain('Welcome to my world'));
  it('starts in English', () => expect(app.locale).toBe('en'));
  it('shows all three language choices', () => expect(app.languages.map((language) => language.code)).toEqual(['en', 'ru', 'kk']));
  it('renders six sidebar navigation controls', () => expect(fixture.nativeElement.querySelectorAll('.navigation .nav-link').length).toBe(6));
  it('includes the owner-provided school in Quick Facts in all three locales', () => {
    expect(Object.values(app.translations).every((copy) => copy.facts.some((fact) => fact.value === 'КГУОШ №50'))).toBe(true);
  });
  it('gives each language control an accessible name', () => {
    const controls = fixture.nativeElement.querySelectorAll('.language-button');
    expect(controls.length).toBe(2);
    controls.forEach((control: HTMLButtonElement) => expect(control.getAttribute('aria-label')).toBeTruthy());
  });
  it('provides alt attributes for every rendered image', () => {
    const images = fixture.nativeElement.querySelectorAll('img');
    expect(images.length).toBeGreaterThan(0);
    images.forEach((image: HTMLImageElement) => expect(image.hasAttribute('alt')).toBe(true));
  });
  it('renders a titled privacy-enhanced YouTube embed', () => {
    const video = fixture.nativeElement.querySelector('.portfolio-video') as HTMLIFrameElement;
    expect(video?.getAttribute('title')).toBeTruthy();
    expect(video?.getAttribute('src')).toContain('youtube-nocookie.com');
  });
  it('does not render visitor submission forms', () => expect(fixture.nativeElement.querySelectorAll('form').length).toBe(0));
  it('shows the local-storage privacy note', () => expect(fixture.nativeElement.querySelector('.privacy-note')?.textContent).toContain('stores your language choice'));
  it('uses an accessible label on each playlist control', () => {
    const controls = fixture.nativeElement.querySelectorAll('.player-controls button');
    expect(controls.length).toBe(3);
    controls.forEach((control: HTMLButtonElement) => expect(control.getAttribute('aria-label')).toBeTruthy());
  });

  it('renders the Skills tab and programming skills', () => {
    app.selectSection('skills');
    expect(app.activeSectionLabel).toBe('My Skills');
    expect(app.t.skills.flatMap((group) => group.items)).toContain('JavaScript');
  });
  it('renders Courses groups and courses', () => {
    app.selectSection('courses');
    expect(app.activeSectionLabel).toBe('Completed Courses');
    expect(app.t.courses.flatMap((group) => group.items)).toContain('Linear Algebra for Engineers');
  });
  it('renders the About section', () => {
    app.selectSection('about');
    expect(app.activeSectionLabel).toBe('About me');
    expect(app.t.aboutTitle).toBe('My Story');
  });
  it('selects the Contacts section', () => {
    app.selectSection('contacts');
    expect(app.activeSectionLabel).toBe('Contact');
  });
  it('renders references', () => {
    app.selectSection('references');
    expect(app.activeSectionLabel).toBe('References');
    expect(app.t.references.length).toBeGreaterThan(0);
  });

  it('switches visible copy to Russian', () => {
    app.setLocale('ru');
    expect(app.t.welcome).toBe('ДОБРО ПОЖАЛОВАТЬ В МОЙ МИР');
  });
  it('switches visible copy to Kazakh', () => {
    app.setLocale('kk');
    expect(app.t.welcome).toBe('ӘЛЕМІМЕ ҚОШ КЕЛДІҢІЗ');
  });
  it('persists locale and updates document language', () => {
    app.setLocale('kk');
    expect(window.localStorage.getItem('site-locale')).toBe('kk');
    expect(document.documentElement.lang).toBe('kk');
  });
  it('closes the language menu after selecting a locale', () => {
    app.toggleLanguageMenu(); app.setLocale('ru');
    expect(app.isLanguageMenuOpen).toBe(false);
  });

  it('keeps the requested track order', () => {
    expect(app.tracks.map((track) => track.title)).toEqual(['Frutiger Strannoe', 'Frutiger Aero', 'Masayoshi']);
  });
  it('advances to the next track and plays it', () => {
    app.changeTrack(1);
    expect(app.currentTrack.title).toBe('Frutiger Aero');
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });
  it('wraps to the final track when skipping backward from the first', () => {
    app.changeTrack(-1);
    expect(app.currentTrack.title).toBe('Masayoshi');
  });
  it('loops to the first track after the final track ends', () => {
    app.currentTrackIndex = 2;
    app.onTrackEnded();
    expect(app.currentTrack.title).toBe('Frutiger Strannoe');
  });
  it('pauses the audio and clears the playing state', () => {
    app.isPlaying = true;
    app.pause();
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
    expect(app.isPlaying).toBe(false);
  });
});
