# Resumo — GitHub: Hello World e GitHub Flow

Fontes:
- [Hello World](https://docs.github.com/pt/get-started/using-github/hello-world)
- [Fluxo do GitHub](https://docs.github.com/pt/get-started/using-github/github-flow)

---

## 1. Hello World

Tutorial prático, todo feito pela interface web (não exige Git instalado nem linha de comando), que ensina o ciclo básico: **repositório → branch → commit → pull request → merge**.

### Conceitos

| Conceito | Ideia central |
|---|---|
| **Repositório** | "Pasta" de um projeto: arquivos, imagens, outras pastas. Costuma ter um `README.md` (escrito em Markdown) descrevendo o projeto. |
| **Branch** | Versão paralela do repositório. A `main` é a definitiva; criar uma branch a partir dela tira um *snapshot* da `main` naquele momento. O que é feito na branch só chega à `main` após o merge. |
| **Commit** | Alteração salva. Cada commit tem uma mensagem explicando *por que* a mudança foi feita — isso forma o histórico do projeto. |
| **Pull request (PR)** | Proposta para incorporar as mudanças de uma branch em outra. Mostra o *diff* (adições em verde, remoções em vermelho) e serve de espaço para discussão e revisão. Pode ser aberto logo após o primeiro commit, antes do código estar pronto. |
| **Merge** | Incorpora a branch na `main`. Se houver conflito, o GitHub bloqueia o merge até ele ser resolvido (via novo commit ou discussão no PR). |

### Passo a passo do exercício

1. **Criar repositório** `hello-world` (público ou privado), marcando *Add a README file*.
2. **Criar branch** `readme-edits` a partir da `main` (menu de branches na aba *Code*).
3. **Editar e commitar**: alterar o `README.md` na branch nova e confirmar com uma mensagem descritiva. Agora a branch difere da `main`.
4. **Abrir PR**: aba *Pull requests* → *New pull request* → comparar `readme-edits` com `main` → revisar o diff → dar título e descrição.
5. **Fazer merge**: *Merge pull request* → *Confirm merge* → *Delete branch* (seguro, já que as mudanças estão na `main`).

---

## 2. GitHub Flow

Fluxo de trabalho **leve e baseado em branches**, útil para qualquer tipo de projeto (o próprio GitHub usa para documentação e políticas). Requer conta e um repositório. Pode ser executado pela web, linha de comando, GitHub CLI ou GitHub Desktop.

### Etapas

1. **Criar uma branch**
   - Nome curto e descritivo (ex.: `add-code-of-conduct`) para que todos vejam o que está em andamento.
   - Isola o trabalho da branch padrão.

2. **Fazer alterações**
   - A branch é um ambiente seguro: erros podem ser revertidos ou corrigidos com novos commits.
   - Commits com mensagens claras (ex.: `fix typo`).
   - **Cada commit = uma mudança isolada e completa.** Ex.: renomear variável num commit e adicionar testes em outro — assim dá para reverter só um deles.
   - `push` frequente: serve de backup remoto e deixa o trabalho visível para colaboradores.
   - **Uma branch por conjunto de mudanças não relacionadas** — facilita revisão e evita que um atraso trave o resto.

3. **Criar um pull request**
   - Pede feedback dos colaboradores. Alguns repositórios exigem aprovação antes do merge.
   - Pode ser aberto como **rascunho (draft)** para feedback antecipado.
   - Descrever o que muda e qual problema resolve; pode incluir imagens, links e tabelas.
   - Vincular a issue relacionada; usando palavra-chave (ex.: `Closes #12`), a issue fecha automaticamente no merge.
   - Comentários em linhas específicas destacam pontos para os revisores.
   - Revisores podem ser solicitados automaticamente ou via `@menção`.
   - *Checks* configurados (CI) aparecem no PR e ajudam a pegar erros antes do merge.

4. **Responder à revisão**
   - Revisores comentam no PR inteiro, em arquivos ou em linhas, inclusive com sugestões de código.
   - Novos commits/pushes na branch atualizam o PR automaticamente.

5. **Fazer merge do PR**
   - Após aprovação, o merge leva as mudanças à branch padrão.
   - O histórico de commits e comentários do PR é preservado.
   - Conflitos precisam ser resolvidos antes.
   - **Branches protegidas** podem bloquear o merge até cumprir requisitos (ex.: N aprovações ou aprovação de um time específico).

6. **Excluir a branch**
   - Sinaliza que o trabalho terminou e evita uso acidental de branches antigas.
   - Nada se perde: PR e commits continuam no histórico, e a branch pode ser restaurada.

---

## 3. Equivalente na linha de comando (complemento)

O tutorial usa só a interface web; o mesmo fluxo com Git local fica assim:

```powershell
git switch -c readme-edits          # cria e entra na branch
# ...edita arquivos...
git add README.md
git commit -m "Atualiza README"     # commit com mensagem descritiva
git push -u origin readme-edits     # envia a branch ao GitHub
# abre o PR pela web (ou: gh pr create)
# após o merge:
git switch main
git pull                            # traz a main atualizada
git branch -d readme-edits          # apaga a branch local
```

---

## Resumo em uma linha

> **Branch → commits pequenos e descritivos → PR → revisão → merge → apagar branch.** A `main` só recebe código revisado.
