import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepItem } from '../ui-types';
import { SynStepper } from './stepper';

@Component({
  imports: [SynStepper],
  template: `
    <syn-stepper
      testId="passos"
      label="Novo estudo"
      [steps]="steps()"
      [current]="current()"
      (stepChange)="changes.push($event)"
    />
  `,
})
class StepperHost {
  readonly steps = signal<(StepItem | string)[]>(['Objetivo', 'Audiência', 'Estímulo', 'Revisão']);
  readonly current = signal(2);
  readonly changes: number[] = [];
}

async function setup(): Promise<{ fixture: ComponentFixture<StepperHost>; root: HTMLElement }> {
  TestBed.configureTestingModule({ imports: [StepperHost] });
  const fixture = TestBed.createComponent(StepperHost);
  await fixture.whenStable();
  return { fixture, root: fixture.nativeElement };
}

function step(root: HTMLElement, index: number): HTMLElement {
  return root.querySelector(`[data-testid="passos-step-${index}"]`)!;
}

describe('syn-stepper (F3; BR2.4, BR2.6)', () => {
  afterEach(() => TestBed.resetTestingModule());

  it('marca o passo atual com aria-current', async () => {
    const { root } = await setup();

    const current = root.querySelectorAll('[aria-current="step"]');
    expect(current).toHaveLength(1);
    expect(step(root, 2).contains(current[0])).toBe(true);
    expect(current[0].textContent).toContain('(atual)');
  });

  it('deixa clicar nos passos concluídos', async () => {
    const { root } = await setup();

    const done = step(root, 0).querySelector('button');
    expect(done?.textContent).toContain('Objetivo');
    expect(done?.textContent).toContain('(concluído)');
    expect(step(root, 1).querySelector('button')).not.toBeNull();
  });

  it('não deixa focar nem clicar no passo pendente', async () => {
    const { root } = await setup();

    const pending = step(root, 3);
    expect(pending.querySelector('button, [tabindex]')).toBeNull();
    expect(pending.textContent).toContain('(pendente)');
  });

  it('mostra o passo com erro em texto, além da cor', async () => {
    const { fixture, root } = await setup();
    fixture.componentInstance.steps.set([
      'Objetivo',
      'Audiência',
      { label: 'Estímulo', state: 'error' },
      'Revisão',
    ]);
    await fixture.whenStable();

    expect(step(root, 2).textContent).toContain('(com erro)');
    expect(step(root, 2).querySelector('.text-danger-700')).not.toBeNull();
  });

  it('emite stepChange com o índice do passo concluído', async () => {
    const { fixture, root } = await setup();

    step(root, 1).querySelector('button')?.click();
    step(root, 0).querySelector('button')?.click();

    expect(fixture.componentInstance.changes).toEqual([1, 0]);
  });
});
