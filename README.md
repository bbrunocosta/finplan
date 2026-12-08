# Finplan
PWA local-first de planejamento financeiro em português. Vue 3, TypeScript, Vite, Pinia e Dexie/IndexedDB. Interface CSS própria, gráficos CSS sem dependências extras.

## Executar
Node 22 recomendado.
```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```
Publique `dist/` em hospedagem estática HTTPS. A instalação/offline via service worker funciona no build de produção, após o primeiro acesso online. No iOS use Safari > Compartilhar > Adicionar à Tela de Início. Não há sincronização entre dispositivos. Faça backups JSON regularmente.

## Regras
- Valor por ocorrência em centavos; para 12 parcelas de R$ 100, informe R$ 100 e 12 ocorrências mensais.
- Projeção de 12 meses a partir do mês selecionado. Saldo inicial é o saldo imediatamente anterior a esse período; ajuste-o ao mudar o período.
- Recorrências mensais preservam o dia original, limitando ao último dia do mês quando necessário. Data final inclusiva. Quinzenal = 15 dias.
- Simulação temporária não altera os lançamentos salvos. Não há conciliação bancária nem controle de pagamento realizado nesta versão.
- Dados locais no IndexedDB, sem login ou backend.
