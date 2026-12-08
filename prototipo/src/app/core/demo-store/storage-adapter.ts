import { InjectionToken } from '@angular/core';

/** Acesso mínimo ao armazenamento do navegador usado pelo DemoStore. */
export interface StorageAdapter {
  /** Falso quando o navegador não guarda dados (o DemoStore entra no modo memória). */
  readonly available: boolean;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  keys(): string[];
}

const PROBE_KEY = 'synthesis:teste-de-gravacao';

/** Armazenamento só na memória, usado quando o navegador recusa o `localStorage`. */
export class MemoryStorageAdapter implements StorageAdapter {
  readonly available: boolean;
  private readonly entries = new Map<string, string>();

  constructor(available = false) {
    this.available = available;
  }

  getItem(key: string): string | null {
    return this.entries.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.entries.set(key, value);
  }

  removeItem(key: string): void {
    this.entries.delete(key);
  }

  keys(): string[] {
    return [...this.entries.keys()];
  }
}

/** Envolve um `Storage` do navegador (normalmente o `localStorage`). */
export class BrowserStorageAdapter implements StorageAdapter {
  readonly available = true;

  constructor(private readonly storage: Storage) {}

  getItem(key: string): string | null {
    return this.storage.getItem(key);
  }

  setItem(key: string, value: string): void {
    this.storage.setItem(key, value);
  }

  removeItem(key: string): void {
    this.storage.removeItem(key);
  }

  keys(): string[] {
    const result: string[] = [];
    for (let index = 0; index < this.storage.length; index += 1) {
      const key = this.storage.key(index);
      if (key !== null) {
        result.push(key);
      }
    }
    return result;
  }
}

/**
 * Tenta usar o `localStorage` com um teste de gravação. Se o navegador não oferecer
 * o armazenamento ou recusar a gravação (modo privado, bloqueio de cookies), devolve
 * o adaptador em memória, marcado como indisponível.
 */
export function createBrowserStorageAdapter(): StorageAdapter {
  try {
    const storage = globalThis.localStorage;
    if (!storage) {
      return new MemoryStorageAdapter(false);
    }
    storage.setItem(PROBE_KEY, '1');
    storage.removeItem(PROBE_KEY);
    return new BrowserStorageAdapter(storage);
  } catch (error) {
    console.warn('[synthesis] o navegador recusou o armazenamento local', describeError(error));
    return new MemoryStorageAdapter(false);
  }
}

function describeError(error: unknown): string {
  return error instanceof Error ? error.name : 'erro desconhecido';
}

export const STORAGE_ADAPTER = new InjectionToken<StorageAdapter>('STORAGE_ADAPTER', {
  providedIn: 'root',
  factory: createBrowserStorageAdapter,
});
