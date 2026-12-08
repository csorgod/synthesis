// Dados de demonstração da área `acesso` (U1). Nomes fictícios.

export interface DemoWorkspace {
  workspaceId: string;
  name: string;
  isDemo: boolean;
}

export interface DemoProfile {
  profileId: string;
  name: string;
  role: string;
  avatarSeed: string;
}

export interface AccessAreaData {
  workspace: DemoWorkspace;
  profile: DemoProfile;
  isTrial: boolean;
}

export const DEMO_WORKSPACE_ID = 'ws-faisca-marketing';

export function seedAccess(): AccessAreaData {
  return {
    workspace: {
      workspaceId: DEMO_WORKSPACE_ID,
      name: 'Faísca Marketing',
      isDemo: true,
    },
    profile: {
      profileId: 'pf-marina-duarte',
      name: 'Marina Duarte',
      role: 'Diretora de Planejamento',
      avatarSeed: 'marina-duarte',
    },
    isTrial: false,
  };
}
