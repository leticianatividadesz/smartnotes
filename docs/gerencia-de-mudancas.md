# Gerência de Mudanças

## Exercício 1: baseline `v0.1.0`

**Por que a tag precisou de um push próprio, em vez de ir junto com o `git push` comum?**

O `git push` comum envia apenas os commits das branches. Tags são referências separadas e não são enviadas por padrão. Por isso foi preciso rodar `git push origin v0.1.0` para que a tag chegasse ao GitHub.

**Qual a diferença entre a tag e a release criadas?**

A tag é um recurso do Git: um marcador fixo em um commit, usado aqui como baseline do estado da `main`. A release é um recurso do GitHub construído sobre uma tag: tem título, notas de versão e o código-fonte compactado para download. Ela existe apenas no GitHub, e não no repositório Git.
