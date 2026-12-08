import { InjectionToken, Signal } from '@angular/core';

import { ServiceError } from '../errors/service-error';

// Contrato C1: DemoStore. Cada unidade registra a sua área com os próprios dados
// iniciais e só lê e grava pelo `AreaHandle` que recebe.

export interface AreaRegistration<T> {
  /** Um dos nomes de área da regra 5 de contract-summary.md. */
  area: string;
  /** Dados iniciais; datas calculadas a partir de hoje (FR2.6). */
  seed: (today: Date) => T;
}

export interface AreaHandle<T> {
  read(): Promise<T>;
  update(change: (current: T) => T): Promise<T>;
}

export interface StorageState {
  schemaVersion: number;
  /** ISO 8601. */
  seededAt: string;
  sizeBytes: number;
  areas: string[];
}

/** Entidade de components.md: área marcada como falhando por `?falha=<área>`. */
export interface FailureFlag {
  area: string;
  active: boolean;
}

/**
 * `checking`: ainda não leu o `localStorage`; `ready`: grava no navegador;
 * `memory`: o navegador não guarda dados e tudo fica só na memória (F6).
 */
export type StorageMode = 'checking' | 'ready' | 'memory';

export interface DemoStoreApi {
  registerArea<T>(registration: AreaRegistration<T>): AreaHandle<T>;
  restoreDemo(): Promise<void>;
  isFailing(area: string): boolean;
  random(seed: string): () => number;
  getState(): StorageState;
  /** Acréscimo da U1: modo de armazenamento, lido pela casca (aviso do F6). */
  readonly mode: Signal<StorageMode>;
  /** Acréscimo da U1: último `STORAGE_FULL`, lido pelo `syn-storage-alert` (F5). */
  readonly lastStorageError: Signal<ServiceError | null>;
  /** Acréscimo da U1: sobe a cada restauração, para as telas recarregarem os dados. */
  readonly revision: Signal<number>;
}

export const DEMO_STORE = new InjectionToken<DemoStoreApi>('DEMO_STORE');
