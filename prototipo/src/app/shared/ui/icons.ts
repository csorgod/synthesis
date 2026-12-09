// Lista fechada dos ícones que o kit aceita por nome (C12, entrada `icon` do botão). Os ícones
// vêm do lucide-angular, empacotados no build (NFR8.12). Ícones que sugerem recurso
// automático, como brilhos, ficam de fora (design-system-mapping.md, Ícones).

import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleGauge,
  Download,
  FileText,
  House,
  Layers,
  Link,
  LucideIconData,
  Mail,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  Upload,
  X,
} from 'lucide-angular';

export const KIT_ICONS = {
  'arrow-up-right': ArrowUpRight,
  check: Check,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'circle-gauge': CircleGauge,
  download: Download,
  'file-text': FileText,
  house: House,
  layers: Layers,
  link: Link,
  mail: Mail,
  pencil: Pencil,
  plus: Plus,
  'rotate-ccw': RotateCcw,
  search: Search,
  'trash-2': Trash2,
  upload: Upload,
  x: X,
} as const satisfies Record<string, LucideIconData>;

export type KitIconName = keyof typeof KIT_ICONS;

/** Ícone da lista, ou nulo para um nome que a lista não tem. */
export function kitIcon(name: string | null | undefined): LucideIconData | null {
  if (!name) {
    return null;
  }
  return Object.prototype.hasOwnProperty.call(KIT_ICONS, name)
    ? KIT_ICONS[name as KitIconName]
    : null;
}
