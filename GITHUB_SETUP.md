# Guia para publicar o projeto no GitHub

## 1. Nome recomendado

```text
ErciEats-AI-Operations-Center
```

## 2. Descrição do repositório

```text
AI-first order risk detection and recovery prototype built on ServiceNow for CareerNow 2026.
```

## 3. Visibilidade

Comece como **Public** apenas depois de confirmar:

- Todos os dados são fictícios
- O XML não possui e-mails pessoais
- Nenhuma credencial foi adicionada
- Nenhum token foi adicionado
- Nenhuma URL interna sensível aparece nos arquivos
- Os screenshots não mostram sua senha, avatar ou informações privadas

Caso ainda exista dúvida, crie como **Private**, revise e altere para Public depois.

## 4. Topics recomendados

```text
servicenow
now-platform
service-portal
flow-designer
javascript
angularjs
human-in-the-loop
ai-governance
workflow
careernow
```

## 5. O que você precisa substituir

### README

Substitua:

```text
SEU-USUARIO
```

pelo seu usuário real do LinkedIn e GitHub.

### Update Set

Coloque seu XML em:

```text
update-set/ercieats-ai-operations-center-v1.0.0.xml
```

### Widgets

Copie o código final da instância para:

```text
src/widgets/ercieats-order-tracker/template.html
src/widgets/ercieats-order-tracker/style.css
src/widgets/ercieats-order-tracker/server-script.js
src/widgets/ercieats-order-tracker/client-controller.js
```

E:

```text
src/widgets/ercieats-ai-operations-center/template.html
src/widgets/ercieats-ai-operations-center/style.css
src/widgets/ercieats-ai-operations-center/server-script.js
src/widgets/ercieats-ai-operations-center/client-controller.js
```

### Screenshots

Adicione os arquivos com os nomes definidos em:

```text
docs/screenshots-checklist.md
```

## 6. Publicação pelo terminal

Abra um terminal dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "feat: publish ErciEats CareerNow prototype"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/ErciEats-AI-Operations-Center.git
git push -u origin main
```

## 7. Publicação pela interface do GitHub

1. Clique em `New repository`
2. Use o nome `ErciEats-AI-Operations-Center`
3. Não marque a criação automática de README
4. Crie o repositório
5. Clique em `Add file`
6. Clique em `Upload files`
7. Arraste o conteúdo da pasta extraída
8. Use a mensagem:

```text
feat: publish ErciEats CareerNow prototype
```

9. Confirme o commit

A interface do GitHub pode limitar a quantidade de arquivos por upload. O terminal é a opção mais confiável.

## 8. Ordem recomendada de commits futuros

Não crie histórico falso.

Use commits apenas quando houver uma mudança real.

```text
docs: add CareerNow project documentation
feat: add order risk evaluation logic
feat: add customer tracking widget
feat: add AI operations center widget
docs: add architecture and data model
security: document customer lookup protection
chore: add v1.0.0 update set
docs: add demo screenshots
```

## 9. Release

Depois que o repositório estiver pronto:

1. Abra `Releases`
2. Clique em `Create a new release`
3. Tag:

```text
v1.0.0
```

4. Título:

```text
CareerNow 2026 Demo
```

5. Descrição:

```text
First public portfolio release of the ErciEats AI Operations Center prototype developed for ServiceNow CareerNow 2026.
```

6. Anexe o XML do Update Set, caso ele esteja sanitizado
7. Publique a release

## 10. Checklist final

- [ ] README renderizando corretamente
- [ ] Banner aparecendo
- [ ] Todos os screenshots carregando
- [ ] Mermaid renderizando
- [ ] Update Set presente
- [ ] Nenhum arquivo vazio importante
- [ ] Links de LinkedIn e GitHub atualizados
- [ ] Sem credenciais
- [ ] Sem dados pessoais
- [ ] Sem URLs internas
- [ ] Resultados marcados como simulados
- [ ] Limitações descritas
- [ ] Desenvolvimento assistido por IA descrito com transparência
