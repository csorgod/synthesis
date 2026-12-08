import { WritableSignal, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DEMO_STORE, DemoStoreApi } from '../../core/demo-store/demo-store.api';
import { ServiceError, simulatedFailure, storageFull } from '../../core/errors/service-error';
import { StorageAlert } from './storage-alert';

interface Setup {
  fixture: ComponentFixture<StorageAlert>;
  lastError: WritableSignal<ServiceError | null>;
}

async function setup(initial: ServiceError | null): Promise<Setup> {
  const lastError = signal<ServiceError | null>(initial);
  const store = { lastStorageError: lastError } as unknown as DemoStoreApi;
  TestBed.configureTestingModule({
    imports: [StorageAlert],
    providers: [{ provide: DEMO_STORE, useValue: store }],
  });
  const fixture = TestBed.createComponent(StorageAlert);
  await fixture.whenStable();
  return { fixture, lastError };
}

function query(fixture: ComponentFixture<StorageAlert>, testId: string): HTMLElement | null {
  return (fixture.nativeElement as HTMLElement).querySelector(`[data-testid="${testId}"]`);
}

describe('syn-storage-alert', () => {
  it('fica oculto sem erro de espaço, inclusive com outro tipo de erro', async () => {
    const { fixture, lastError } = await setup(null);
    expect(query(fixture, 'storage-alert')).toBeNull();

    lastError.set(simulatedFailure('creditos'));
    await fixture.whenStable();

    expect(query(fixture, 'storage-alert')).toBeNull();
  });

  it('mostra a mensagem e o botão ao receber STORAGE_FULL', async () => {
    const { fixture, lastError } = await setup(null);

    lastError.set(storageFull('creditos'));
    await fixture.whenStable();

    const alert = query(fixture, 'storage-alert');
    expect(alert?.getAttribute('role')).toBe('alert');
    expect(query(fixture, 'storage-alert-message')?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'O navegador não tem mais espaço para guardar seus dados. Restaure a demonstração para liberar espaço.',
    );
    expect(query(fixture, 'storage-alert-restore')?.textContent?.trim()).toBe(
      'Restaurar demonstração',
    );
  });

  it('pede a confirmação de restauração ao clicar no botão', async () => {
    const { fixture } = await setup(storageFull('creditos'));
    const requested: HTMLElement[] = [];
    fixture.componentInstance.restoreRequested.subscribe((origin) => requested.push(origin));

    const button = query(fixture, 'storage-alert-restore');
    button?.click();

    expect(requested).toEqual([button]);
  });
});
