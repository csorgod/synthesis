import {
  Building2,
  Contact,
  FlaskConical,
  House,
  LucideIconData,
  MessageCircle,
  Plug,
  TrendingUp,
  UserCog,
  Users,
} from 'lucide-angular';

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIconData;
  route: string;
  /** Item inativo: cor apagada, aria-disabled, sem navegação e dica "Em breve". */
  active: boolean;
}

// Ordem do F2 (AC1.1.1). Cada item se ativa no bloco que constrói a área.
export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'inicio', label: 'Início', icon: House, route: '/', active: true },
  { id: 'clientes', label: 'Clientes', icon: Building2, route: '/clientes', active: false },
  { id: 'estudos', label: 'Estudos', icon: FlaskConical, route: '/estudos', active: true },
  { id: 'audiencias', label: 'Audiências', icon: Users, route: '/audiencias', active: false },
  { id: 'personas', label: 'Personas', icon: Contact, route: '/personas', active: false },
  { id: 'tendencias', label: 'Tendências', icon: TrendingUp, route: '/tendencias', active: false },
  { id: 'conversa', label: 'Conversa', icon: MessageCircle, route: '/conversa', active: false },
  { id: 'integracoes', label: 'Integrações', icon: Plug, route: '/integracoes', active: false },
  { id: 'equipe', label: 'Equipe', icon: UserCog, route: '/equipe', active: false },
];

/** Rotas das áreas ainda inativas; abertas direto, levam ao Início (F2, passo 5). */
export const INACTIVE_ROUTES: readonly string[] = NAV_ITEMS.filter((item) => !item.active).map(
  (item) => item.route.slice(1),
);
