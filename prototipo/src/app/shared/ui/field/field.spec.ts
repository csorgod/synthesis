import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldKind, FieldOption } from '../ui-types';
import { SynField } from './field';

const OPTIONS: FieldOption[] = [
  { value: 'aceitacao', label: 'Aceitação do público' },
  { value: 'intencao', label: 'Intenção de contratar' },
  { value: 'engajamento', label: 'Engajamento' },
];

@Component({
  imports: [SynField],
  template: `
    <syn-field
      testId="campo"
      [label]="label()"
      [kind]="kind()"
      [hint]="hint()"
      [error]="error()"
      [required]="required()"
      [options]="options"
      [(value)]="value"
    />
  `,
})
class FieldHost {
  readonly label = signal('Nome do cliente');
  readonly kind = signal<FieldKind>('text');
  readonly hint = signal<string | null>(null);
  readonly error = signal<string | null>(null);
  readonly required = signal(false);
  readonly options = OPTIONS;
  readonly value = signal('');
}

async function setup(
  change: (host: FieldHost) => void = () => undefined,
): Promise<{ fixture: ComponentFixture<FieldHost>; host: FieldHost; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [FieldHost] });
  const fixture = TestBed.createComponent(FieldHost);
  change(fixture.componentInstance);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  return { fixture, host: fixture.componentInstance, root: fixture.nativeElement };
}

describe('syn-field (FieldSpec; BR5.6)', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    document.body.replaceChildren();
  });

  it('liga o rótulo ao controle', async () => {
    const { root } = await setup();
    const control = root.querySelector<HTMLInputElement>('[data-testid="campo-control"]')!;
    const label = root.querySelector('label')!;

    expect(label.getAttribute('for')).toBe(control.id);
    expect(label.textContent?.trim()).toBe('Nome do cliente');
    expect(control.type).toBe('text');
  });

  it('liga a mensagem de erro por aria-describedby, com aria-invalid', async () => {
    const { fixture, host, root } = await setup((item) =>
      item.hint.set('Como aparece nos relatórios.'),
    );
    const control = root.querySelector<HTMLInputElement>('[data-testid="campo-control"]')!;
    expect(control.getAttribute('aria-invalid')).toBeNull();

    host.error.set('Informe o nome do cliente.');
    await fixture.whenStable();

    const error = root.querySelector('[data-testid="campo-error"]')!;
    const hint = root.querySelector('[data-testid="campo-hint"]')!;
    expect(control.getAttribute('aria-invalid')).toBe('true');
    expect(control.getAttribute('aria-describedby')).toBe(`${hint.id} ${error.id}`);
    expect(error.textContent?.trim()).toBe('Informe o nome do cliente.');
    expect(error.querySelector('lucide-icon')).not.toBeNull();
  });

  it('marca o campo obrigatório no controle e no rótulo', async () => {
    const { root } = await setup((item) => item.required.set(true));
    const control = root.querySelector<HTMLInputElement>('[data-testid="campo-control"]')!;

    expect(control.required).toBe(true);
    expect(root.querySelector('label')?.textContent).toContain('*');
  });

  it('usa o tipo e-mail e devolve o valor digitado', async () => {
    const { fixture, host, root } = await setup((item) => {
      item.kind.set('email');
      item.label.set('E-mail');
    });
    const control = root.querySelector<HTMLInputElement>('[data-testid="campo-control"]')!;
    expect(control.type).toBe('email');
    expect(control.getAttribute('autocomplete')).toBe('email');

    control.value = 'contato@agencia.exemplo';
    control.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(host.value()).toBe('contato@agencia.exemplo');
  });

  it('escolhe na escolha única pelas setas, dando a volta', async () => {
    const { fixture, host, root } = await setup((item) => {
      item.kind.set('radio');
      item.label.set('O que medir');
      item.value.set('aceitacao');
    });
    const radio = (value: string): HTMLInputElement =>
      root.querySelector(`[data-testid="campo-${value}"]`)!;
    radio('aceitacao').focus();

    radio('aceitacao').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }),
    );
    await fixture.whenStable();
    expect(host.value()).toBe('intencao');
    expect(document.activeElement).toBe(radio('intencao'));

    radio('intencao').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }),
    );
    radio('aceitacao').dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }),
    );
    await fixture.whenStable();
    expect(host.value()).toBe('engajamento');
    expect(radio('engajamento').checked).toBe(true);
    expect(root.querySelector('legend')?.textContent?.trim()).toBe('O que medir');
  });
});
