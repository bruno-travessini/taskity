# Questão 4 — E se o processo fosse outro? (Modelo em V)

## Processo escolhido

**Modelo em V.** Escolhido pelo contraste com o perfil DevOps do Taskify. No Modelo em V, cada fase de especificação, no lado esquerdo do V, tem uma fase de teste correspondente, no lado direito: requisitos ↔ teste de aceitação, projeto do sistema ↔ teste de sistema, arquitetura ↔ teste de integração, projeto de módulo ↔ teste unitário. A rastreabilidade entre especificação e verificação é planejada desde o início, e não construída a cada merge como hoje.

## 1. Baseline

Deixaria de ser contínua. Seria gerada ao fim de cada fase do V, depois de uma revisão formal: baseline de requisitos (Especificação de Requisitos aprovada), baseline de projeto, baseline de código e, por fim, a baseline de produto, quando os testes de aceitação passassem. Hoje o `.github/workflows/cd.yml` gera tag e Release a cada merge `feat`/`fix`, como as v1.1.0 e v1.1.1. No V, o gatilho seria a aprovação do marco de fase. Uma regra como a da Issue #7 (recusar login com campos vazios) só entraria em produção junto com as demais da mesma versão planejada.

## 2. Formalidade

Toda mudança em um item já baselinado passaria por um CCB, formado pelo gerente de configuração, o responsável pelos testes e o representante do cliente. O motivo é que uma mudança em um requisito invalida o plano de teste correspondente no lado direito do V. Por isso não haveria distinção entre alto e baixo risco: alterar o comportamento do `loginUser` em `src/modules/user/user.service.js` exigiria reabrir a especificação, o caso de teste e a matriz de rastreabilidade.

## 3. Mudanças no repositório

- **`.github/workflows/cd.yml`:** o gatilho `push` na `main` com cálculo de versão por Conventional Commits seria substituído por disparo manual com tag de marco (por exemplo, `v2.0.0-aceite`). A Release só existiria depois da aprovação formal da fase de aceitação.
- **Environments `staging` e `production` e o `ambientes.yml`:** `staging` passaria a representar o ambiente de teste de sistema e de aceitação, com aprovação obrigatória do responsável por QA. O job `production` exigiria, além do aceite do responsável pelo repositório, o do representante do cliente, registrando a assinatura do teste de aceitação.
- **Templates de Issue e `.github/pull_request_template.md`:** seria criado um `ISSUE_TEMPLATE/solicitacao-mudanca.yml` com campos de requisito afetado, nível do V afetado e análise de impacto nos testes. O template de PR exigiria o identificador do requisito e do caso de teste que o verifica.
- **Novos itens de configuração:** `docs/requisitos/`, `docs/projeto/` e `docs/testes/plano-de-testes.md`, com uma matriz de rastreabilidade ligando cada requisito (ex.: RF-03, nome não pode ser vazio) aos testes, como `user.name.test.js`. Esses documentos seriam versionados ao lado do `docs/PGCS_Taskify_DevOps.md`.
- **`CODEOWNERS` e a regra "Protecao da branch mainn":** `docs/requisitos/` e `docs/testes/` exigiriam aprovação do responsável por QA. O bypass usado nos PRs #6 e #10 seria proibido, porque quebra a rastreabilidade exigida pelo processo.

## 4. Encaixe

O Modelo em V combina mal com o Taskify.

- **Estabilidade dos requisitos:** o V pressupõe requisitos estáveis e definidos no início, mas as regras do Taskify surgem com o uso: a validação de nome em branco (Issue #3), os campos vazios no login (Issue #7) e a normalização de e-mail (Issue #9) apareceram em sequência.
- **Criticidade e regulação:** o Taskify é um gerenciador de tarefas sem regulação e com baixo impacto de falha. O incidente simulado da Issue #11 foi resolvido em minutos com rollback, sem dano relevante.
- **Tolerância a retrabalho tardio:** no V, um defeito encontrado na aceitação obriga a voltar ao lado esquerdo, o que é caro. No Taskify, esse custo é baixo porque cada mudança é pequena e reversível.

O V faria sentido em domínios críticos e regulados, como software médico ou embarcado. Para o Taskify, o perfil DevOps atual continua sendo o mais adequado.
