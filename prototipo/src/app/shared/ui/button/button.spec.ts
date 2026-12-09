import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { ButtonVariant } from '../ui-types';
import { SynButton } from './button';

@Component({
  imports: [SynButton],
  template: `
    <button
      type="button"
      synButton
      data-testid="text-button"
      [variant]="variant()"
      [loading]="loading()"
      [disabled]="disabled()"
      (pressed)="presses = presses + 1"
    >
      Salvar
    </button>
    <button
      type="button"
      synButton
      aria-disabled="true"
      data-testid="soon-button"
      [loading]="loading()"
      (pressed)="presses = presses + 1"
    >
      Em breve
    </button>
  `,
})
class ButtonHost {
  readonly variant = signal<ButtonVariant>('primary');
  readonly loading = signal(false);
  readonly disabled = signal(false);
  presses = 0;
}

@Component({
  imports: [SynButton],
  // O botão sem rótulo é o erro que o teste quer provocar (BR2.3).
  template: `
    <!-- eslint-disable-next-line @angular-eslint/template/elements-content -->
    <button type="button" synButton icon="plus" data-testid="icon-button"></button>
  `,
})
class IconOnlyHost {}

async function setup(): Promise<{ fixture: ComponentFixture<ButtonHost>; host: ButtonHost }> {
  TestBed.configureTestingModule({ imports: [ButtonHost] });
  const fixture = TestBed.createComponent(ButtonHost);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance };
}

function byTestId(fixture: ComponentFixture<unknown>, testId: string): HTMLButtonElement {
  return (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`)!;
}

describe('syn-button (C12; BR2.3)', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    TestBed.resetTestingModule();
  });

  it('emite pressed no clique', async () => {
    const { fixture, host } = await setup();

    byTestId(fixture, 'text-button').click();

    expect(host.presses).toBe(1);
  });

  it('não emite pressed com loading', async () => {
    const { fixture, host } = await setup();
    host.loading.set(true);
    await fixture.whenStable();

    byTestId(fixture, 'text-button').click();

    expect(host.presses).toBe(0);
  });

  it('não emite pressed com disabled, que usa o disabled nativo', async () => {
    const { fixture, host } = await setup();
    host.disabled.set(true);
    await fixture.whenStable();
    const button = byTestId(fixture, 'text-button');

    button.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(button.disabled).toBe(true);
    expect(host.presses).toBe(0);
  });

  it('marca aria-busy e aria-disabled com loading e devolve o aria-disabled do template', async () => {
    const { fixture, host } = await setup();
    const button = byTestId(fixture, 'text-button');
    const soon = byTestId(fixture, 'soon-button');
    expect(button.getAttribute('aria-busy')).toBeNull();
    expect(soon.getAttribute('aria-disabled')).toBe('true');

    host.loading.set(true);
    await fixture.whenStable();
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.disabled).toBe(false);

    host.loading.set(false);
    await fixture.whenStable();
    expect(button.getAttribute('aria-busy')).toBeNull();
    expect(button.getAttribute('aria-disabled')).toBeNull();
    expect(soon.getAttribute('aria-disabled')).toBe('true');
    soon.click();
    expect(host.presses).toBe(0);
  });

  it('escreve console.error no botão só com ícone e sem rótulo', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    TestBed.configureTestingModule({ imports: [IconOnlyHost] });
    const fixture = TestBed.createComponent(IconOnlyHost);
    await fixture.whenStable();

    expect(error).toHaveBeenCalledWith(
      'syn-button: botão só com ícone precisa de ariaLabel (BR2.3).',
      byTestId(fixture, 'icon-button'),
    );
    expect(byTestId(fixture, 'icon-button').classList).toContain('syn-btn-icon-only');
  });

  it('cai na variante padrão com uma variante desconhecida', async () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const { fixture, host } = await setup();
    host.variant.set('neon' as ButtonVariant);
    await fixture.whenStable();

    const classes = byTestId(fixture, 'text-button').classList;
    expect(classes).toContain('syn-btn-primary');
    expect(classes).not.toContain('neon');
    expect(error).toHaveBeenCalledWith(
      'syn-button: variante desconhecida "neon"; usando "primary".',
    );
  });
});
