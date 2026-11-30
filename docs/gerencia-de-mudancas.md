# Gerência de Mudanças

## Exercício 1: baseline `v0.1.0`

**Por que a tag precisou de um push próprio, em vez de ir junto com o `git push` comum?**

O `git push` comum envia apenas os commits das branches. Tags são referências separadas e não são enviadas por padrão. Por isso foi preciso rodar `git push origin v0.1.0` para que a tag chegasse ao GitHub.

**Qual a diferença entre a tag e a release criadas?**

A tag é um recurso do Git: um marcador fixo em um commit, usado aqui como baseline do estado da `main`. A release é um recurso do GitHub construído sobre uma tag: tem título, notas de versão e o código-fonte compactado para download. Ela existe apenas no GitHub, e não no repositório Git.

## Observação sobre o fechamento automático de issues (Exercício 4)

Nos exercícios 3 e 4, alguns pull requests de feature foram abertos com a base na `main`, que é a base padrão do GitHub, em vez da `develop`. Foi o caso do PR #26 (`feat/issue-25`, ligado à issue #25) e do PR #35 (`docs/issue-34`, ligado à issue #34). Como esses PRs entraram na branch padrão, o GitHub fechou as issues ligadas a eles (#25 e #34) logo após o merge, antes da release.

Isso mostra a regra do fechamento automático: ele só ocorre quando uma mudança ligada à issue chega à **branch padrão** (`main`). O fluxo correto do Exercício 4 é abrir o PR de feature com a base em `develop`, sem `Closes #N`, deixando a issue aberta, e usar o `Closes #N` apenas no PR da release para a `main`.

Para evitar o erro, deve-se conferir a linha `base: develop` no formulário do PR antes de criá-lo. Nesse projeto, a rota `PUT /v1/notes/:id` chegou à `main` com a versão `0.2.0` e a tag `v0.2.0`, e a `develop` foi realinhada pelo PR #30.

## Observação sobre a autoria dos commits iniciais

Os commits dos exercícios 1 a 8 de Git (do hello world até a resolução do conflito do README) aparecem no histórico com o autor `mariaeduarrda2801-boop`. Isso aconteceu porque o `user.name` e o `user.email` do `git config` do meu computador estavam com a identidade de outra conta, usada em outro trabalho, na época em que esses commits foram feitos. Todo o trabalho foi realizado por mim, e a configuração foi corrigida: os commits seguintes aparecem com o autor `letiszn`. O histórico não foi reescrito, para preservar as tags, a Release e os pull requests.
