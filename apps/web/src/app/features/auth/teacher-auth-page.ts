import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { countries, federalStates, berlinSchools } from '../../../../../../libs/contracts/src/teacher-options';
import { StudioApi, ApiError } from '../../core/studio-api';
import { HlmButton } from '../../shared/helm/hlm-button';
import { HlmCard } from '../../shared/helm/hlm-card';
import { HlmInput, HlmNativeSelect, HlmCheckbox } from '../../shared/helm/hlm-field';
import { authCopy } from './auth-copy';

const stateNames: Record<string, string> = {
  BW: 'Baden-Württemberg', BY: 'Bayern', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen',
  HH: 'Hamburg', HE: 'Hessen', MV: 'Mecklenburg-Vorpommern', NI: 'Niedersachsen',
  NW: 'Nordrhein-Westfalen', RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen',
  ST: 'Sachsen-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thüringen',
};

@Component({
  selector: 'studio-teacher-auth-page',
  imports: [FormsModule, HlmButton, HlmCard, HlmInput, HlmNativeSelect, HlmCheckbox],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="grid min-h-screen place-items-center bg-background p-4">
      @if (registering) {
      <section class="grid w-full max-w-7xl gap-4 rounded-xl border border-border bg-muted/30 p-4 md:p-6">
        <header class="flex flex-wrap items-start justify-between gap-4">
          <div class="grid gap-2">
            <p class="font-semibold tracking-wider text-primary">{{ copy.registerStep }}</p>
            <h1 class="text-3xl font-semibold">{{ copy.registerTitle }}</h1>
            <p class="text-muted-foreground">{{ copy.registerIntro }}</p>
          </div>
          <span class="rounded-full border border-border bg-card px-4 py-2">{{ copy.europeTeachers }}</span>
        </header>
        <section hlmCard class="p-4 md:p-6">
          @if (error()) { <p role="alert" class="mb-4 text-destructive">{{ error() }}</p> }
          <form class="grid gap-6" (ngSubmit)="submit()">
            <div class="grid gap-4">
              <div><h2 class="text-xl font-semibold">{{ copy.personalDetails }}</h2><p class="text-muted-foreground">{{ copy.personalHint }}</p></div>
              <div class="grid gap-4 md:grid-cols-2">
                <label class="grid gap-2 font-medium">{{ copy.fullName }}<input hlmInput required maxlength="160" autocomplete="name" [(ngModel)]="fullName" name="fullName" /></label>
                <label class="grid gap-2 font-medium">{{ copy.schoolEmail }}<input hlmInput required type="email" maxlength="254" autocomplete="email" [(ngModel)]="email" name="email" /></label>
                <label class="grid auto-rows-min gap-2 font-medium">{{ copy.subject }}
                  <select hlmNativeSelect [(ngModel)]="subject" name="subject">
                    <option value="">{{ copy.choose }}</option>
                    <option value="Geographie">{{ copy.subjectGeography }}</option>
                    <option value="Geschichte">{{ copy.subjectHistory }}</option>
                    <option value="Ethik">{{ copy.subjectEthics }}</option>
                    <option value="Religion">{{ copy.subjectReligion }}</option>
                  </select>
                </label>
                <label class="grid auto-rows-min gap-2 font-medium">{{ copy.password }}<input hlmInput required type="password" autocomplete="new-password" [(ngModel)]="password" name="password" /></label>
              </div>
            </div>
            <div class="grid gap-4 border-t border-border pt-6">
              <div><h2 class="text-xl font-semibold">{{ copy.locationDetails }}</h2><p class="text-muted-foreground">{{ copy.locationHint }}</p></div>
              <div class="grid gap-4 md:grid-cols-3">
                <label class="grid gap-2 font-medium">{{ copy.country }}
                  <select hlmNativeSelect required [(ngModel)]="countryCode" name="countryCode" (ngModelChange)="countryChanged()">
                    @for (country of countryOptions; track country.code) { <option [value]="country.code">{{ country.name }}</option> }
                  </select>
                </label>
                @if (countryCode === 'DE') {
                  <label class="grid gap-2 font-medium">{{ copy.federalState }}
                    <select hlmNativeSelect required [(ngModel)]="federalStateCode" name="federalStateCode" (ngModelChange)="stateChanged()">
                      <option value="">{{ copy.choose }}</option>
                      @for (state of stateOptions; track state.code) { <option [value]="state.code">{{ state.name }}</option> }
                    </select>
                  </label>
                  @if (federalStateCode) {
                    @if (federalStateCode === 'BE') {
                      <label class="grid gap-2 font-medium">{{ copy.school }}
                        <select hlmNativeSelect required [(ngModel)]="schoolName" name="schoolName">
                          <option value="">{{ copy.choose }}</option>
                          @for (school of berlinSchools; track school) { <option [value]="school">{{ school }}</option> }
                        </select>
                      </label>
                    } @else {
                      <label class="grid gap-2 font-medium">{{ copy.school }}<input hlmInput required maxlength="200" [(ngModel)]="schoolName" name="schoolName" /></label>
                    }
                  }
                }
              </div>
            </div>
            <footer class="flex flex-wrap items-center justify-end gap-4 border-t border-border pt-4">
              <div class="flex flex-wrap items-center gap-3">
                <a [href]="loginUrl" class="text-primary">{{ copy.already }}</a>
                <a [href]="loginUrl" hlmBtn variant="outline">{{ copy.cancel }}</a>
                <button hlmBtn type="submit" [disabled]="busy()">{{ busy() ? copy.wait : copy.saveAndStart }}</button>
              </div>
            </footer>
          </form>
        </section>
      </section>
      } @else {
      <section hlmCard class="grid w-full max-w-lg gap-5 p-6">
        <div class="grid gap-1">
          <h1 class="text-2xl font-semibold">{{ registering ? copy.register : copy.signIn }}</h1>
          <p class="text-muted-foreground">Classroom Studio</p>
        </div>
        @if (error()) { <p role="alert" class="text-destructive">{{ error() }}</p> }
        <form class="grid gap-4" (ngSubmit)="submit()">
          <label class="grid gap-1">{{ copy.email }}<input hlmInput required type="email" maxlength="254" autocomplete="email" [(ngModel)]="email" name="email" /></label>
          <label class="grid gap-1">{{ copy.password }}<input hlmInput required type="password" autocomplete="current-password" [(ngModel)]="password" name="password" /></label>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="flex items-center gap-2"><input hlmCheckbox type="checkbox" [(ngModel)]="remember" name="remember" />{{ copy.remember }}</label>
              <a href="/login?forgot=1" class="underline">{{ copy.forgot }}</a>
            </div>
          <button hlmBtn type="submit" [disabled]="busy()">{{ busy() ? copy.wait : copy.signIn }}</button>
        </form>
        <a [href]="registerUrl" class="underline">{{ copy.newAccount }}</a>
      </section>
      }
    </main>
  `,
})
export class TeacherAuthPage {
  private readonly api = inject(StudioApi);
  protected readonly copy = authCopy;
  readonly registering = location.pathname === '/register';
  readonly berlinSchools = berlinSchools;
  readonly countryOptions = countries.map((code) => ({ code, name: new Intl.DisplayNames(['de'], { type: 'region' }).of(code) ?? code })).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  readonly stateOptions = federalStates.map((code) => ({ code, name: stateNames[code] }));
  readonly busy = signal(false);
  readonly error = signal(new URLSearchParams(location.search).has('forgot')
    ? authCopy.forgotHelp : new URLSearchParams(location.search).has('network') ? authCopy.network : '');
  fullName = '';
  email = '';
  password = '';
  subject = '';
  countryCode = 'DE';
  federalStateCode = '';
  schoolName = '';
  remember = false;
  private readonly next = new URLSearchParams(location.search).get('next');
  readonly loginUrl = '/login' + (this.next ? '?next=' + encodeURIComponent(this.next) : '');
  readonly registerUrl = '/register' + (this.next ? '?next=' + encodeURIComponent(this.next) : '');

  countryChanged() {
    this.federalStateCode = '';
    this.schoolName = '';
  }
  stateChanged() {
    this.schoolName = '';
  }
  private destination() {
    if (!this.next?.startsWith('/')) return '/';
    try {
      const target = new URL(this.next, location.origin);
      return target.origin === location.origin ? target.pathname + target.search + target.hash : '/';
    } catch { return '/'; }
  }
  async submit() {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    try {
      if (this.registering) {
        await this.api.request('/auth/register', { method: 'POST', body: {
          fullName: this.fullName, email: this.email, password: this.password, subject: this.subject,
          countryCode: this.countryCode, federalStateCode: this.countryCode === 'DE' ? this.federalStateCode || null : null,
          schoolName: this.countryCode === 'DE' ? this.schoolName || null : null,
        } });
      } else {
        await this.api.request('/auth/login', { method: 'POST', body: { email: this.email, password: this.password, remember: this.remember } });
      }
      location.assign(this.destination());
    } catch (error) {
      this.error.set(error instanceof ApiError
        ? error.status === 401 ? authCopy.invalid
          : error.status === 403 ? authCopy.unverified
          : error.status === 0 ? authCopy.network : error.message
        : authCopy.failed);
      this.busy.set(false);
    }
  }
}
