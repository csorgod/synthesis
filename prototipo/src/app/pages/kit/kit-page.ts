import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { formatDecimal } from '../../core/format';
import { SynBarChart } from '../../shared/ui/bar-chart/bar-chart';
import { SynButton } from '../../shared/ui/button/button';
import { SynCard } from '../../shared/ui/card/card';
import { SynChip } from '../../shared/ui/chip/chip';
import { SynChoiceGroup } from '../../shared/ui/choice-group/choice-group';
import { SynConfidenceBadge } from '../../shared/ui/confidence-badge/confidence-badge';
import { SynCountUp } from '../../shared/ui/count-up/count-up';
import { SynDistributionChart } from '../../shared/ui/distribution-chart/distribution-chart';
import { SynEmptyState } from '../../shared/ui/empty-state/empty-state';
import { SynErrorState } from '../../shared/ui/error-state/error-state';
import { SynField } from '../../shared/ui/field/field';
import { SynGauge } from '../../shared/ui/gauge/gauge';
import { SynIndicatorBar } from '../../shared/ui/indicator/indicator-bar';
import { SynModal } from '../../shared/ui/modal/modal';
import { SynPairedBars } from '../../shared/ui/paired-bars/paired-bars';
import { SynPersonaAvatar } from '../../shared/ui/avatar/persona-avatar';
import { SynPersonaScene } from '../../shared/ui/persona-scene/persona-scene';
import { SynSidePanel } from '../../shared/ui/side-panel/side-panel';
import { SynSkeleton } from '../../shared/ui/skeleton/skeleton';
import { SynStepper } from '../../shared/ui/stepper/stepper';
import { SynTabPanel } from '../../shared/ui/tabs/tab-panel';
import { SynTabs } from '../../shared/ui/tabs/tabs';
import { SynTag } from '../../shared/ui/tag/tag';
import { ToastService } from '../../shared/ui/toast/toast.service';
import * as data from './kit.data';

/** Tempo da ação simulada nos botões com carregamento e no modal ocupado. */
const SIMULATED_WORK_MS = 1500;

/**
 * Página /kit (F9; BR10.1): mostra cada peça do kit com dados fictícios de `kit.data.ts`.
 * Fica fora do menu, é carregada só quando o endereço abre e não usa nenhum serviço de
 * `core/` nem o armazenamento do navegador (NFR8.11).
 */
@Component({
  selector: 'syn-kit-page',
  imports: [
    RouterLink,
    SynBarChart,
    SynButton,
    SynCard,
    SynChip,
    SynChoiceGroup,
    SynConfidenceBadge,
    SynCountUp,
    SynDistributionChart,
    SynEmptyState,
    SynErrorState,
    SynField,
    SynGauge,
    SynIndicatorBar,
    SynModal,
    SynPairedBars,
    SynPersonaAvatar,
    SynPersonaScene,
    SynSidePanel,
    SynSkeleton,
    SynStepper,
    SynTabPanel,
    SynTabs,
    SynTag,
  ],
  templateUrl: './kit-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KitPage {
  private readonly toasts = inject(ToastService);
  private readonly document = inject(DOCUMENT);
  private readonly timers = new Set<ReturnType<typeof setTimeout>>();

  protected readonly data = data;

  // Botões
  protected readonly buttonLoading = signal(false);

  // Cartões, chips e abas
  protected readonly cardOpenCount = signal(0);
  protected readonly choice = signal<string | null>('comparativo');
  protected readonly chips = signal<readonly string[]>(data.KIT_CHIPS);
  protected readonly chipSelected = signal(true);
  protected readonly activeTab = signal('resumo');

  // Campos
  protected readonly studyName = signal('Lançamento do cartão sem anuidade');
  protected readonly email = signal('contato@exemplo');
  protected readonly emailError = computed(() =>
    this.email().includes('@') && this.email().includes('.')
      ? null
      : 'Digite um e-mail válido, como nome@empresa.com.br.',
  );
  protected readonly personaCount = signal('24');
  protected readonly briefing = signal('');
  protected readonly segment = signal('fintech');
  protected readonly acceptTerms = signal(false);
  protected readonly goal = signal('aceitacao');

  // Sobreposições
  protected readonly modalOpen = signal(false);
  protected readonly modalBusy = signal(false);
  protected readonly panelOpen = signal(false);

  // Estados e passos
  protected readonly emptyActionCount = signal(0);
  protected readonly retryCount = signal(0);
  protected readonly step = signal(2);

  // Indicadores e números
  private readonly indicatorIndex = signal(0);
  protected readonly indicatorValue = computed(
    () => data.KIT_INDICATOR_STEPS[this.indicatorIndex()],
  );
  protected readonly indicatorInputLabel = computed(() => {
    const value = this.indicatorValue();
    return typeof value === 'number'
      ? formatDecimal(value, Number.isInteger(value) ? 0 : 1)
      : 'texto';
  });
  private readonly countIndex = signal(0);
  protected readonly countValue = computed(() => data.KIT_COUNT_STEPS[this.countIndex()]);

  // Cena
  protected readonly sceneDone = signal(false);
  protected readonly sceneProgress = computed(() => (this.sceneDone() ? 100 : 40));

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.timers.forEach((handle) => clearTimeout(handle));
      this.timers.clear();
    });
  }

  /** Leva a seção ao topo e o foco ao título dela; âncoras com # quebram com a base da página. */
  protected goTo(sectionId: string): void {
    const heading = this.document.getElementById(`kit-${sectionId}-title`);
    if (!heading) {
      return;
    }
    heading.setAttribute('tabindex', '-1');
    heading.scrollIntoView({ block: 'start' });
    heading.focus({ preventScroll: true });
  }

  protected simulateLoading(): void {
    this.buttonLoading.set(true);
    this.later(() => this.buttonLoading.set(false));
  }

  protected removeChip(label: string): void {
    this.chips.update((chips) => chips.filter((chip) => chip !== label));
  }

  protected resetChips(): void {
    this.chips.set(data.KIT_CHIPS);
  }

  protected confirmDelete(): void {
    this.modalBusy.set(true);
    this.later(() => {
      this.modalBusy.set(false);
      this.modalOpen.set(false);
      this.toasts.show({ tone: 'success', message: 'Estudo excluído.' });
    });
  }

  protected showToast(kind: 'success' | 'action' | 'error'): void {
    if (kind === 'success') {
      this.toasts.show({ tone: 'success', message: 'Estudo salvo.' });
    } else if (kind === 'action') {
      this.toasts.show({ tone: 'info', message: 'Versão arquivada.', actionLabel: 'Desfazer' });
    } else {
      this.toasts.show({
        tone: 'error',
        message: 'Não conseguimos salvar o estudo. Tente de novo.',
      });
    }
  }

  protected nextIndicator(): void {
    this.indicatorIndex.update((index) => (index + 1) % data.KIT_INDICATOR_STEPS.length);
  }

  protected nextCount(): void {
    this.countIndex.update((index) => (index + 1) % data.KIT_COUNT_STEPS.length);
  }

  protected toggleScene(): void {
    this.sceneDone.update((done) => !done);
  }

  private later(callback: () => void): void {
    const handle = setTimeout(() => {
      this.timers.delete(handle);
      callback();
    }, SIMULATED_WORK_MS);
    this.timers.add(handle);
  }
}
