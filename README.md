# ErciEats AI Operations Center

> Protótipo funcional desenvolvido na **ServiceNow Now Platform** para demonstrar uma jornada de recuperação inteligente de pedidos em risco, com automação, supervisão humana, experiência do cliente e rastreabilidade das decisões.

![ErciEats AI Operations Center](./docs/images/01-operations-center-overview.png)

---

## Sobre o projeto

O **ErciEats AI Operations Center** é uma aplicação customizada construída em uma Personal Developer Instance da ServiceNow.

O projeto representa a operação de uma empresa fictícia de delivery chamada **ErciEats**. A solução acompanha um pedido desde sua criação, identifica sinais operacionais de risco, inicia uma recuperação automática, encaminha decisões críticas para aprovação humana e registra todo o processo.

A aplicação conecta diferentes recursos da plataforma em uma única jornada funcional:

- Tabelas customizadas
- Business Rule
- Client Script
- Flow Designer
- Service Portal
- Widgets customizados
- GlideRecord
- Roles e ACLs
- Recovery Cases
- AI Decision Logs
- Human-in-the-loop
- Dashboard operacional

O objetivo não foi criar apenas uma interface visual, mas demonstrar como dados, lógica, automação e experiência podem trabalhar juntos dentro da Now Platform.

---

## CareerNow 2026

Este protótipo foi desenvolvido para o **CareerNow 2026 — Control the Future**, programa de imersão realizado pela ServiceNow.

O desafio era construir um case fictício de sucesso envolvendo toda a jornada de relacionamento com um cliente:

```text
Marketing
   ↓
Sales e Pré-vendas
   ↓
Discovery
   ↓
Demonstração
   ↓
Implementação
   ↓
Geração de valor
   ↓
Customer Success e expansão
```

A empresa fictícia escolhida foi a **ErciEats**.

Durante o Discovery do case, foi identificado que a empresa já utilizava inteligência artificial em diferentes pontos da operação, porém atendimento, restaurantes, logística e previsão de demanda trabalhavam de forma isolada.

A principal conclusão foi:

> **A ErciEats não precisava apenas de mais IA. Precisava transformar inteligências isoladas em uma operação coordenada, mensurável e governada.**

A PDI foi apresentada como a prova funcional da solução proposta.

---

## Problema de negócio

A ErciEats possuía diferentes iniciativas de inteligência artificial, mas ainda enfrentava problemas operacionais importantes:

- O atendimento informava prazos que a logística não conseguia cumprir
- Restaurantes recebiam orientações conflitantes
- A previsão de demanda não estava conectada à execução
- Pedidos em risco eram identificados tarde demais
- O cliente descobria o problema antes de a empresa agir
- Decisões críticas não possuíam uma trilha centralizada
- A operação reagia aos atrasos em vez de preveni-los

A causa-raiz era a falta de coordenação entre dados, sistemas, equipes e decisões.

---

## Solução proposta

A aplicação monitora três sinais operacionais principais:

1. Atraso estimado
2. Carga do restaurante
3. Disponibilidade de entregadores

Com base nesses sinais, uma Business Rule calcula a pontuação de risco do pedido.

Os níveis utilizados são:

| Nível | Significado |
|---|---|
| Low | Operação dentro do esperado |
| Medium | Sinais iniciais de risco |
| High | Pedido exige atenção operacional |
| Critical | Pedido exige recuperação e supervisão humana |

Quando o risco é crítico:

1. O pedido é atualizado
2. Um Recovery Case é criado
3. Um AI Decision Log é registrado
4. A recuperação é iniciada
5. O cliente visualiza o novo estado no portal
6. A decisão é encaminhada para aprovação humana
7. Após a aprovação, outro Flow conclui a recuperação
8. O cliente é marcado como notificado
9. A atuação humana é registrada
10. O Operations Center apresenta o resultado

---

## Demonstração da jornada

### 1. Consulta do pedido

O portal permite que o cliente informe o número do pedido e o e-mail utilizado na compra.

![Consulta do pedido](./docs/images/03-customer-portal-search.png)

A experiência foi criada para esconder a complexidade operacional e apresentar somente as informações relevantes ao cliente.

---

### 2. Pedido em risco

Quando os sinais operacionais pioram, o pedido passa a ser classificado como crítico.

![Pedido aguardando aprovação](./docs/images/04-customer-portal-awaiting-approval.png)

Nesse estado:

- O pedido está em risco
- A recuperação já foi iniciada
- O cliente recebe uma comunicação clara
- A aprovação humana ainda está pendente
- A timeline apresenta o progresso da jornada

---

### 3. Supervisão humana

Pedidos críticos ultrapassam os limites definidos pela política e não são concluídos automaticamente.

A aplicação cria um Recovery Case para centralizar:

- Pedido relacionado
- Status da recuperação
- Pontuação de risco
- Motivo do risco
- Ação recomendada
- Aprovação humana
- Responsável pela aprovação
- Datas de abertura e encerramento

![Recovery Case](./docs/images/12-recovery-case.png)

---

### 4. Pedido recuperado

Depois que a ação é aprovada, o segundo Flow conclui a recuperação.

![Pedido recuperado](./docs/images/02-customer-portal-recovered.png)

O portal passa a mostrar:

- Status recuperado
- Cliente notificado
- Timeline atualizada
- Recuperação concluída
- Registro do Human Supervisor
- Resultado da ação

---

## Operations Center

O **ErciEats AI Operations Center** é o dashboard operacional interno da solução.

![Operations Center](./docs/images/01-operations-center-overview.png)

O widget consulta as três tabelas principais da aplicação e consolida as informações em uma visão executiva.

### Métricas apresentadas

- Pedidos monitorados
- Pedidos em risco
- Pedidos recuperados
- Aprovações humanas pendentes
- Taxa de recuperação
- Agentes registrados

### Informações operacionais

- Pedidos prioritários
- Restaurante relacionado
- Nível de risco
- Pontuação de risco
- Atraso estimado
- Status da recuperação
- Última atualização
- Aprovações pendentes
- Decisões recentes

Outro cenário do dashboard pode ser visto abaixo:

![Operations Center com aprovações pendentes](./docs/images/05-operations-center-pending-approvals.png)

---

## Arquitetura da aplicação

```mermaid
flowchart LR
    FORM[ErciEats Order Form] --> CS[Prepare New ErciEats Order]
    CS --> ORDER[(ErciEats Orders)]
    ORDER --> BR[Calculate Order Risk]
    BR --> FLOW1[Intelligent Order Recovery]
    FLOW1 --> CASE[(Recovery Case)]
    FLOW1 --> LOG[(AI Decision Log)]
    CASE --> HUMAN[Human Approval]
    HUMAN --> FLOW2[Complete Human Approved Recovery]
    FLOW2 --> ORDER
    FLOW2 --> CASE
    FLOW2 --> LOG
    ORDER --> PORTAL[ErciEats Order Tracker]
    LOG --> PORTAL
    ORDER --> OPS[AI Operations Center]
    CASE --> OPS
    LOG --> OPS
```

A solução foi dividida em quatro camadas.

### Camada de dados

- ErciEats Orders
- Recovery Case
- AI Decision Log

### Camada de lógica

- Business Rule para cálculo de risco
- Client Script para preparação do pedido
- Dois Flows para iniciar e concluir a recuperação

### Camada de experiência

- Portal do cliente
- ErciEats Order Tracker
- ErciEats AI Operations Center

### Camada de controle

- Aprovação humana
- Roles
- ACLs
- Decision Logs
- Métricas operacionais

---

## Modelo de dados

```mermaid
erDiagram
    ERCIEATS_ORDER ||--o{ RECOVERY_CASE : "possui"
    ERCIEATS_ORDER ||--o{ AI_DECISION_LOG : "gera"
    RECOVERY_CASE ||--o{ AI_DECISION_LOG : "registra"

    ERCIEATS_ORDER {
        string order_id
        string customer_name
        string customer_email
        string restaurant
        choice order_status
        integer delay_minutes
        choice restaurant_load
        choice courier_availability
        integer risk_score
        choice risk_level
        string risk_reason
        boolean human_approval_required
        choice recovery_status
        decimal compensation_amount
        boolean customer_notified
        datetime recovered_at
    }

    RECOVERY_CASE {
        string number
        reference order
        choice status
        integer risk_score
        string risk_reason
        string recommended_action
        choice approval_status
        reference approved_by
        datetime opened_at
        datetime closed_at
    }

    AI_DECISION_LOG {
        reference order
        reference recovery_case
        string agent_name
        string decision
        string action_executed
        decimal confidence
        boolean human_approval_required
        choice outcome
        datetime executed_at
    }
```

### Tabelas técnicas

| Tabela | Nome técnico | Responsabilidade |
|---|---|---|
| ErciEats Orders | `x_1543815_erciea_0_ercieats_order` | Armazena pedidos, sinais e status da recuperação |
| Recovery Case | `x_1543815_erciea_0_recovery_case` | Controla a ocorrência e a aprovação humana |
| AI Decision Log | `x_1543815_erciea_0_ai_decision_log` | Registra decisões, ações e resultados |

---

## ErciEats Orders

A tabela de pedidos funciona como a entidade central da aplicação.

Cada registro reúne:

- Order ID
- Nome do cliente
- E-mail do cliente
- Restaurante
- Status do pedido
- Minutos de atraso
- Carga do restaurante
- Disponibilidade de entregadores
- Pontuação de risco
- Nível de risco
- Motivo do risco
- Necessidade de aprovação
- Status da recuperação
- Valor de compensação
- Cliente notificado
- Data de recuperação

![Formulário do pedido em risco](./docs/images/10-order-form-at-risk.png)

---

## Business Rule

A Business Rule **Calculate Order Risk** executa no servidor antes da inserção ou atualização do pedido.

![Configuração da Business Rule](./docs/images/06-business-rule-config.png)

Ela avalia:

### Atraso

| Condição | Pontos |
|---|---:|
| Atraso a partir de 10 minutos | 30 |
| Atraso a partir de 20 minutos | 50 |

### Carga do restaurante

| Condição | Pontos |
|---|---:|
| High | 20 |
| Overloaded | 35 |

### Disponibilidade de entregadores

| Condição | Pontos |
|---|---:|
| Low | 20 |
| Critical | 35 |

### Classificação

| Pontuação | Nível |
|---|---|
| 0 a 29 | Low |
| 30 a 59 | Medium |
| 60 a 79 | High |
| 80 ou mais | Critical |

Quando o pedido se torna crítico, o campo `human_approval_required` é marcado como verdadeiro.

---

## Client Script

O Client Script **Prepare New ErciEats Order** é executado no carregamento de um novo registro.

![Client Script](./docs/images/07-client-script.png)

Ele prepara o formulário com:

- Order ID de demonstração
- Status inicial em entrega
- Atraso inicial de 5 minutos
- Carga do restaurante normal
- Disponibilidade de entregadores normal
- Recuperação inicialmente não necessária
- Compensação inicial igual a zero

O script verifica se o registro é novo e evita substituir valores já preenchidos.

---

## Flow Designer

A automação foi dividida em dois Flows.

### Intelligent Order Recovery

Esse Flow é iniciado quando o nível de risco muda para High ou Critical.

![Intelligent Order Recovery](./docs/images/09-flow-intelligent-order-recovery.png)

Ações principais:

1. Atualiza o pedido
2. Cria um Recovery Case
3. Cria um AI Decision Log
4. Verifica se a aprovação humana é obrigatória
5. Atualiza os registros de acordo com o resultado
6. Mantém a jornada rastreável

### Complete Human Approved Recovery

Esse Flow é iniciado quando o Approval Status do Recovery Case muda para Approved.

![Complete Human Approved Recovery](./docs/images/08-flow-complete-approved-recovery.png)

Ações principais:

1. Atualiza o pedido
2. Atualiza o Recovery Case
3. Cria um AI Decision Log
4. Registra a conclusão da recuperação
5. Marca o cliente como notificado
6. Registra a atuação do Human Supervisor

---

## AI Decision Log

A tabela de Decision Logs funciona como trilha de auditoria da solução.

![AI Decision Log](./docs/images/11-ai-decision-log.png)

Cada registro pode apresentar:

- Agent Name
- Outcome
- Confidence
- Executed At
- Human Approval Required
- Pedido relacionado
- Recovery Case relacionado
- Decisão
- Ação executada

Essa estrutura permite responder:

- Quem atuou?
- Qual decisão foi tomada?
- Qual ação foi executada?
- A aprovação humana era obrigatória?
- Qual foi o resultado?
- Quando a execução ocorreu?

---

## Human-in-the-loop

A aplicação não automatiza indiscriminadamente decisões críticas.

Quando o risco ultrapassa o limite definido, o pedido é encaminhado para supervisão humana.

Esse desenho demonstra um princípio importante:

> **A automação executa o que pode ser realizado com segurança.  
> O humano assume decisões que exigem julgamento e responsabilidade.**

Em uma implementação real, exemplos de decisões que poderiam exigir aprovação incluem:

- Compensações acima de um limite
- Cancelamentos complexos
- Suspeita de fraude
- Segurança alimentar
- Impacto financeiro elevado
- Exceções envolvendo parceiros
- Situações sensíveis para o cliente

---

## Experiência do cliente

O portal foi desenvolvido para oferecer uma comunicação clara em cada etapa.

### Antes do risco

O cliente consulta o pedido utilizando seus dados.

### Durante a recuperação

O portal informa que um possível atraso foi identificado e que a operação já iniciou uma recuperação.

### Depois da aprovação

O cliente visualiza que o pedido foi recuperado, que a comunicação foi autorizada e que a jornada foi concluída.

O objetivo é impedir que o cliente receba mensagens contraditórias de atendimento, restaurante e logística.

---

## Principais funcionalidades

- Criação de pedidos customizados
- Geração de Order ID para demonstração
- Cálculo automático de risco
- Classificação Low, Medium, High e Critical
- Registro dos motivos do risco
- Criação automática de Recovery Cases
- Aprovação humana
- Registro de AI Decision Logs
- Atualização do cliente
- Timeline visual
- Portal responsivo
- Operations Center
- Pedidos prioritários
- Métricas operacionais
- Taxa de recuperação
- Contagem de agentes
- Roles e ACLs
- Separação entre experiência do cliente e operação interna

---

## Estrutura do repositório

```text
ErciEats-AI-Operations-Center/
│
├── README.md
├── GITHUB_SETUP.md
├── CHANGELOG.md
├── SECURITY.md
├── LICENSE
├── .gitignore
│
├── update-set/
│   ├── README.md
│   └── ercieats-ai-operations-center-v1.0.0.xml
│
├── src/
│   ├── business-rules/
│   │   └── calculate-order-risk.js
│   │
│   ├── client-scripts/
│   │   └── prepare-new-ercieats-order.js
│   │
│   ├── flows/
│   │   └── README.md
│   │
│   └── widgets/
│       ├── ercieats-order-tracker/
│       │   ├── template.html
│       │   ├── style.css
│       │   ├── server-script.js
│       │   └── client-controller.js
│       │
│       └── ercieats-ai-operations-center/
│           ├── template.html
│           ├── style.css
│           ├── server-script.js
│           └── client-controller.js
│
├── docs/
│   ├── architecture.md
│   ├── data-model.md
│   ├── career-now-context.md
│   ├── demo-script.md
│   ├── security-and-limitations.md
│   └── images/
│       ├── 01-operations-center-overview.png
│       ├── 02-customer-portal-recovered.png
│       ├── 03-customer-portal-search.png
│       ├── 04-customer-portal-awaiting-approval.png
│       ├── 05-operations-center-pending-approvals.png
│       ├── 06-business-rule-config.png
│       ├── 07-client-script.png
│       ├── 08-flow-complete-approved-recovery.png
│       ├── 09-flow-intelligent-order-recovery.png
│       ├── 10-order-form-at-risk.png
│       ├── 11-ai-decision-log.png
│       └── 12-recovery-case.png
│
└── presentation/
    └── README.md
```

---

## Instalação

### Update Set

1. Baixe o XML disponível em `update-set/`
2. Acesse uma instância de desenvolvimento
3. Navegue até:

```text
System Update Sets
→ Retrieved Update Sets
```

4. Clique em `Import Update Set from XML`
5. Faça upload do arquivo
6. Abra o Retrieved Update Set
7. Execute `Preview Update Set`
8. Revise erros e conflitos
9. Execute `Commit Update Set`
10. Verifique as tabelas, Flows, widgets, roles e ACLs
11. Ative os Flows caso necessário
12. Teste os cenários da aplicação

> Importe somente em uma instância de desenvolvimento ou teste.

---

## Como testar

### Cenário normal

```text
Delay Minutes: 5
Restaurant Load: Normal
Courier Availability: Normal
```

Resultado esperado:

```text
Risk Score: 0
Risk Level: Low
Human Approval Required: false
Recovery Status: Not Required
```

### Cenário médio

```text
Delay Minutes: 12
Restaurant Load: Normal
Courier Availability: Normal
```

Resultado esperado:

```text
Risk Score: 30
Risk Level: Medium
```

### Cenário alto

```text
Delay Minutes: 12
Restaurant Load: High
Courier Availability: Low
```

Resultado esperado:

```text
Risk Score: 70
Risk Level: High
Human Approval Required: false
```

### Cenário crítico

```text
Delay Minutes: 25
Restaurant Load: Overloaded
Courier Availability: Critical
```

Resultado esperado:

```text
Risk Score: 120
Risk Level: Critical
Human Approval Required: true
```

Jornada esperada:

1. Pedido classificado como crítico
2. Recovery Case criado
3. Decision Log registrado
4. Portal atualizado
5. Aprovação humana solicitada
6. Caso aprovado
7. Recuperação concluída
8. Cliente notificado
9. Human Supervisor registrado
10. Dashboard atualizado

---

## Segurança e limitações

### Segurança

- Não compartilhe credenciais administrativas
- Não publique tokens
- Não publique senhas
- Não utilize dados reais de clientes
- Proteja o Operations Center com role
- Revise as ACLs antes da distribuição
- Valide a consulta do portal com mais de uma informação
- Utilize autenticação adequada em uma implementação real

### Limitações

- A classificação de risco é determinística
- Não existe um modelo de machine learning treinado
- Não há integração real com restaurantes ou entregadores
- Os resultados de negócio apresentados no case são simulados
- AI Agents e AI Control Tower fazem parte da visão conceitual
- O Order ID da demonstração não substitui um mecanismo produtivo de numeração
- O projeto não foi submetido a testes de carga
- A aplicação foi construída para aprendizado, portfólio e demonstração

---

## Resultados simulados do case

| Indicador | Resultado simulado |
|---|---:|
| Cancelamentos de pedidos em risco | -28% |
| Tempo médio de recuperação | -42% |
| Pedidos recuperados antes do contato do cliente | +18% |
| CSAT em casos recuperados | +16 pontos |
| Desperdício estimado | -12% |
| Casos de baixo risco resolvidos automaticamente | 64% |

Esses indicadores foram utilizados somente no case fictício do CareerNow e não representam resultados de uma implementação real.

---

## Tecnologias e recursos utilizados

- ServiceNow Now Platform
- ServiceNow Studio
- Flow Designer
- Service Portal
- AngularJS
- JavaScript
- HTML
- CSS
- GlideRecord
- Business Rules
- Client Scripts
- Custom Tables
- Roles
- ACLs
- Update Sets
- Human-in-the-loop
- Decision Logs
- Git
- GitHub

---

## Principais aprendizados

O desenvolvimento do projeto permitiu praticar:

- Estrutura de aplicações scoped
- Modelagem de tabelas customizadas
- Relacionamento entre registros
- Lógica server-side
- Lógica client-side
- Business Rules before
- GlideRecord
- Flow Designer
- Comunicação entre Server Script e Client Controller
- Desenvolvimento de widgets
- AngularJS no Service Portal
- Human-in-the-loop
- Auditoria de decisões
- Organização de formulários e listas
- Métricas operacionais
- Debugging de choices e valores internos
- Segurança de consultas
- Construção de uma demo end-to-end
- Apresentação executiva de uma solução técnica

Mais do que praticar funcionalidades isoladas, o principal aprendizado foi compreender como dados, lógica, automação, experiência e governança se conectam em um único fluxo.

---

## Processo de desenvolvimento

O projeto foi idealizado, configurado, integrado, testado e apresentado por **Isaac Ambrozevicius** em uma Personal Developer Instance da ServiceNow.

Ferramentas de inteligência artificial foram utilizadas como apoio para:

- Ideação
- Estruturação inicial
- Scaffolding de interfaces
- Revisão de código
- Organização da documentação

A arquitetura da aplicação, a configuração da plataforma, a integração dos componentes, os testes, o debugging, a validação da jornada e a apresentação final permaneceram sob responsabilidade do desenvolvedor.

---

## Roadmap

Possíveis evoluções:

- Substituir o Order ID de demonstração por Auto Number
- Vincular pedidos ao usuário autenticado
- Implementar notificações reais
- Adicionar integrações externas
- Criar SLAs para Recovery Cases
- Adicionar testes automatizados
- Criar proteção contra casos duplicados
- Implementar diferentes níveis de aprovação
- Adicionar Performance Analytics
- Criar dashboards históricos
- Melhorar acessibilidade
- Avaliar uso real de AI Agents
- Avaliar governança com AI Control Tower

---

## Apresentação

A apresentação utilizada no CareerNow está disponível no Canva:

[Visualizar apresentação ErciEats](https://www.canva.com/d/ysxLS8CbnzPgPX6)

---

## Autor

Desenvolvido por **Isaac Ambrozevicius**.

- ServiceNow Certified System Administrator — CSA
- ServiceNow Certified Application Developer — CAD
- ServiceNow Certified Implementation Specialist — Data Foundations
- Professional Scrum Master I — PSM I
- Professional Scrum Product Owner I — PSPO I
- Software Engineering Student — FIAP
- ServiceNow Junior Analyst

---

## Aviso legal

Este é um projeto educacional e demonstrativo criado para o CareerNow 2026.

**ErciEats** é uma empresa fictícia utilizada exclusivamente no contexto do case.

ServiceNow, Now Platform e os nomes de produtos relacionados são marcas de seus respectivos proprietários.

Este repositório não representa uma implementação oficial da ServiceNow e não deve ser utilizado diretamente em produção sem revisão técnica, de segurança e de governança.
