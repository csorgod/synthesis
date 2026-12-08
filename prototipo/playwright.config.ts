import { defineConfig, devices } from '@playwright/test';

// Endereço do container de teste. O comando de verificação sobe o projeto compose
// `synthesis-verify` na porta 8090 e passa o endereço por esta variável.
const baseURL = process.env['SYNTHESIS_BASE_URL'] ?? 'http://localhost:8090';

const viewport = { width: 1280, height: 800 };

export default defineConfig({
  testDir: './e2e',
  // Um motor de cada vez, para a medida da primeira tela não disputar a máquina.
  workers: 1,
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  timeout: 30_000,
  outputDir: 'test-results/artefatos',
  reporter: [['list'], ['html', { outputFolder: 'test-results/relatorio', open: 'never' }]],
  use: {
    baseURL,
    viewport,
    locale: 'pt-BR',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], viewport } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], viewport } },
    { name: 'webkit', use: { ...devices['Desktop Safari'], viewport } },
  ],
});
