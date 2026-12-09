# Componentes de tela: U1, fatia mínima

Componentes que a U1 cria. Os fluxos estão em `functional-spec.md`. A U2 troca os botões, o menu e os estados mínimos daqui pelos componentes definitivos do kit (C12), sem mudar o comportamento descrito aqui. Os nomes seguem `interaction-spec.md`.

## Hierarquia

```
syn-app-shell
├── syn-sidebar                      (menu lateral, nove itens)
├── syn-topbar
│   ├── logo "S" Synthesis
│   ├── syn-client-switcher          (inativo até a U5)
│   ├── syn-credit-balance           (pílula de saldo, ativa)
│   ├── "Fazer upgrade", "Comprar créditos"  (inativos até a U3)
│   ├── syn-study-tray               (inativa até a U9, contador 0)
│   ├── botão da conversa            (inativo até a U11)
│   └── menu do usuário              (avatar, "Restaurar demonstração")
├── aviso de modo memória            (só quando o navegador não guarda dados)
├── syn-storage-alert                (só depois de um STORAGE_FULL)
└── área de conteúdo (rotas)
    ├── /            Início: saudação e cartão de créditos
    ├── /estudos     Estudos: lista vazia
    └── qualquer outra rota desconhecida: Página não encontrada
```

## Componentes

### syn-app-shell
- **Estado:** a sessão (C2) e o modo de armazenamento (`pronto` ou `memória`).
- **Comportamento:** monta o menu, a barra e o conteúdo, aplica a transição de 150 a 300 ms entre rotas e mostra o aviso do modo memória (F6).

### syn-sidebar
- **Entradas:** a lista de itens com `rótulo`, `ícone`, `rota` e `ativo`.
- **Comportamento:**
  - o item da rota atual fica em índigo claro;
  - o item inativo tem cor apagada, `aria-disabled`, não navega e mostra a dica "Em breve" no hover e no foco;
  - o item ativo navega por clique e por Enter.
- **Itens na U1:** Início (ativo), Clientes, Estudos (ativo), Audiências, Personas, Tendências, Conversa, Integrações e Equipe. Os que não estão marcados como ativos ficam inativos.

### syn-topbar
- **Comportamento:** a ordem da esquerda para a direita segue o F7. Cada controle inativo tem rótulo para leitor de tela e a dica "Em breve".

### syn-credit-balance (pílula)
- **Estado:** `carregando`, `pronto` (com `Balance` de C3) ou `erro` (com `ServiceError` de C0).
- **Saída:** abre o detalhe do saldo ao clicar.
- **Detalhe:**
  - 1.300 do mês, 700 extras, "Renova em 12 dias";
  - "Ver extrato" inativo até a U3.
- **Texto do total:** número com separador de milhar ("2.000 créditos").

### Cartão de créditos do Início
- **Estado:** o mesmo da pílula (E2).
- **Conteúdo:**
  - "2.000 disponíveis";
  - uma barra com duas partes, "1.300 do mês" e "700 extras";
  - "Renova em 12 dias".
- **Erro:** "Não conseguimos carregar seu saldo." com "Tentar de novo".

### Início
- **Conteúdo:** "Olá, Marina" e o cartão de créditos. Os outros quadros do Início chegam com as unidades donas (U8 e U9).

### Estudos
- **Conteúdo:**
  - o título "Estudos";
  - o estado vazio com o ícone, "Nenhum estudo ainda" e "Os estudos que você criar aparecem aqui.";
  - o botão "Novo estudo" inativo, com a dica "Em breve", até a U9.

### Página não encontrada
- **Conteúdo:** "Página não encontrada", "O endereço que você abriu não existe." e o botão "Voltar ao Início".

### Menu do usuário
- **Conteúdo:** nome e cargo da pessoa e o item "Restaurar demonstração".
- **Comportamento:** abre a confirmação do F4. A confirmação prende o foco enquanto está aberta, fecha com Esc e devolve o foco ao avatar.
- **Texto da confirmação:** título "Restaurar a demonstração?" e o texto do AC1.3.2, "Os dados voltam ao estado inicial. Estudos criados por você serão apagados.", com "Restaurar" e "Cancelar".

### syn-storage-alert
- **Entrada:** o último erro `STORAGE_FULL` publicado pelo DemoStore (C1).
- **Conteúdo:** "O navegador não tem mais espaço para guardar seus dados. Restaure a demonstração para liberar espaço." e o botão "Restaurar demonstração".
- **Comportamento:** aparece no topo do conteúdo com papel de alerta para leitor de tela; o botão abre a mesma confirmação do menu do usuário (F4, passo 2). Some depois de uma restauração bem-sucedida.

### Notificação
- **Comportamento:** aparece no canto por 4 segundos, com papel de status para leitor de tela. Na U1, só "Demonstração restaurada.".

## Integração com os serviços

| Componente | Contrato | Operação |
|---|---|---|
| Pílula e cartão de créditos | C3 | `getBalance` |
| Casca, saudação e avatar | C2 | `session` |
| Menu do usuário | C1 | `restoreDemo` |
| Casca (aviso de modo memória) | C1 | `getState` |
| `syn-storage-alert` | C1 | último `STORAGE_FULL` e `restoreDemo` |

As telas importam só os contratos, nunca a implementação simulada.

## Validação de formulário

A U1 não tem formulário. A única entrada é a confirmação de restauração.

## Acessibilidade aplicada na U1

- foco visível em todos os controles;
- contraste de pelo menos 4,5:1 (o texto pequeno apagado usa `--color-muted` #6B6F7C);
- todo botão só com ícone tem rótulo;
- o estado inativo não é indicado só pela cor: também é anunciado como desativado e tem a dica.
