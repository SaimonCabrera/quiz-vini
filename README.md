# Quiz — Qual Vinícius do Joguei no Grupo combina com você?

## Como abrir o quiz

O projeto precisa de um **servidor local** (não basta só dar duplo clique no `index.html` em alguns casos).

### Opção 1 — Terminal (recomendado)

Na pasta do projeto, execute:

```bash
python3 -m http.server 8080
```

Depois abra no navegador: **http://localhost:8080**

### Opção 2 — Cursor / VS Code

1. Abra a pasta `quiz-vini` no editor.
2. Vá em **Run and Debug** (Executar e depurar).
3. Escolha **「Abrir quiz no Chrome」** e pressione F5.

O servidor na porta 8080 será iniciado automaticamente.

### Opção 3 — macOS (atalho)

```bash
cd /caminho/para/quiz-vini
python3 -m http.server 8080 &
open http://localhost:8080
```

Para parar o servidor: `Ctrl+C` no terminal onde ele está rodando.

## Enviar para o GitHub

1. Crie um repositório vazio em [github.com/new](https://github.com/new) (sem README, sem `.gitignore`).
2. No terminal, na pasta do projeto:

```bash
git remote add origin https://github.com/SEU_USUARIO/quiz-vini.git
git push -u origin main
```

Substitua `SEU_USUARIO` pelo seu usuário do GitHub.

Se o repositório já existir e der erro de remote, use:

```bash
git remote set-url origin https://github.com/SEU_USUARIO/quiz-vini.git
git push -u origin main
```
