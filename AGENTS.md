# AGENTS.md — VigiAA Mobile

## 1. Contexto do projeto

O VigiAA é um aplicativo móvel desenvolvido utilizando React Native e Expo.

### Tecnologias

- Expo SDK 58;
- React Native 0.88.1;
- React 19.3.0;
- React Navigation 7;
- JavaScript como linguagem predominante;
- TypeScript disponível no projeto;
- Backend desenvolvido em Python/Django.

O arquivo `package.json` deve ser considerado a fonte de referência para as versões das dependências instaladas.

## 2. Documentação técnica

Antes de implementar alterações relacionadas ao Expo, consulte a documentação correspondente à versão utilizada pelo projeto.

Documentação do Expo SDK 58:
https://docs.expo.dev/versions/v58.0.0/

Não utilize exemplos de versões anteriores sem verificar sua compatibilidade com as dependências atuais.

## 3. Diretrizes de desenvolvimento

- Preserve a arquitetura e as funcionalidades existentes.
- Priorize soluções nativas, simples e de fácil manutenção.
- Evite abstrações desnecessárias.
- Não instale, atualize ou remova dependências sem autorização.
- Não realize alterações que estejam fora do escopo solicitado.
- Não migre arquivos JavaScript para TypeScript sem autorização.
- Respeite as convenções de nomenclatura existentes.
- Preserve comentários relevantes e regras de negócio.
- Não altere configurações do backend, autenticação ou comunicação com a API sem autorização.
- Não reverta alterações realizadas pelo desenvolvedor.
- Não exponha credenciais, tokens ou informações sensíveis.

## 4. Metodologia de trabalho

O desenvolvimento deve ocorrer de maneira incremental e organizada.

Para cada etapa:

1. Analise os arquivos envolvidos.
2. Identifique dependências e possíveis impactos.
3. Apresente a abordagem proposta.
4. Aguarde aprovação antes de realizar alterações.
5. Implemente somente as alterações aprovadas.
6. Revise os arquivos modificados.
7. Execute as validações disponíveis.
8. Apresente um resumo das alterações e eventuais pendências.
9. Aguarde autorização antes de iniciar a próxima etapa.

Não declare que uma funcionalidade foi validada caso os testes correspondentes não tenham sido efetivamente executados.

## 5. Arquitetura de estilos

O projeto utiliza o StyleSheet nativo do React Native.

Os estilos devem ser organizados dentro de `src/styles/`, respeitando a separação entre:

- Theme: constantes da identidade visual;
- Global: estilos compartilhados;
- Screens: estilos específicos das telas;
- Navigation: configurações visuais da navegação;
- Components: estilos de componentes reutilizáveis, quando necessário.

Não introduza bibliotecas externas de estilização sem autorização.

## 6. Preservação das funcionalidades

Tenha especial atenção à preservação dos seguintes comportamentos:

- Navegação entre telas;
- Cabeçalhos padrão do React Navigation;
- Autenticação e gerenciamento de sessão;
- Validação e envio de formulários;
- Permissões e localização;
- Comportamento do teclado;
- Rolagem automática e manual dos formulários.

Preserve os ajustes existentes relacionados ao `KeyboardAvoidingView`, `useHeaderHeight()` e `keyboardVerticalOffset`.

## 7. Projetos e atividades em andamento

Antes de realizar alterações relacionadas a uma atividade planejada, consulte seu respectivo documento dentro de `docs/`.

### Refatoração da arquitetura de estilos

Documento de referência: `docs/STYLE_REFACTORING.md`.

Esse documento contém o contexto, as decisões arquiteturais, as etapas de implementação e o progresso da refatoração.

## 8. Comunicação

- Utilize português brasileiro nas explicações e relatórios.
- Seja objetivo e tecnicamente preciso.
- Informe riscos, limitações e inconsistências identificadas.
- Não presuma informações que possam ser verificadas diretamente nos arquivos do projeto.

## 9. Convenções de commits

O projeto adota uma convenção de mensagens de commit inspirada no Gitmoji, utilizando emojis semânticos acompanhados de títulos descritivos em português brasileiro.

### 9.1. Formato

Todas as mensagens de commit devem seguir o formato:

`<emoji> <título descritivo>`

### 9.2. Padronização dos títulos

- Utilize apenas um emoji no início do título.
- Selecione o emoji de acordo com a finalidade principal das alterações.
- Escreva os títulos em português brasileiro.
- Inicie o título com um verbo de ação no presente do indicativo, como Adiciona, Corrige, Refatora, Atualiza, Remove ou Implementa.
- Utilize títulos objetivos, concisos e específicos.
- Evite descrições genéricas, como "Atualizações", "Ajustes gerais" ou "Correções diversas".
- Não utilize ponto final no título.
- Não utilize prefixos do Conventional Commits, como `feat:`, `fix:` ou `refactor:`.
- Quando necessário, utilize o corpo do commit para detalhar alterações mais extensas.

### 9.3. Emojis e suas finalidades

| Emoji | Finalidade |
| --- | --- |
| 🎉 | Inicialização de um projeto |
| ✨ | Adição de novas funcionalidades |
| 🐛 | Correção de bugs |
| ♻️ | Refatoração de código sem alteração intencional de comportamento |
| 🎨 | Melhorias visuais ou de interface |
| 🚚 | Movimentação ou renomeação de arquivos e diretórios |
| 🔥 | Remoção de código ou arquivos |
| 📝 | Criação ou atualização de documentação |
| 🔧 | Alteração de arquivos de configuração |
| 🔨 | Criação ou atualização de scripts |
| ⚡ | Melhorias de desempenho |
| ⬆️ | Atualização de dependências |
| ⬇️ | Rebaixamento de versões de dependências |
| ➕ | Adição de dependências |
| ➖ | Remoção de dependências |
| ✅ | Criação ou atualização de testes |
| 🔒 | Correções ou melhorias de segurança |
| ♿ | Melhorias de acessibilidade |
| 🚑 | Correções críticas |
| 🚀 | Publicação ou disponibilização de uma versão |
| 🔖 | Criação de versões ou tags de lançamento |

### 9.4. Exemplos de mensagens

- ♻️ Refatora a estrutura de estilos das telas de autenticação
- ♻️ Refatora a estrutura de estilos das telas de formulários
- ♻️ Centraliza as constantes da identidade visual
- ♻️ Consolida os estilos globais reutilizáveis
- 🎨 Padroniza a identidade visual do aplicativo
- 🐛 Corrige o comportamento do teclado nas telas de cadastro
- ✨ Implementa a recuperação de senha
- 📝 Atualiza a documentação da refatoração de estilos
- 🔥 Remove arquivos não utilizados do template Expo
- 🔨 Melhora o script de inicialização do ambiente de desenvolvimento
- 🔧 Atualiza as configurações do Expo
- ♿ Melhora a acessibilidade dos campos de formulário

### 9.5. Organização dos commits

- Priorize commits pequenos, coesos e com responsabilidades bem definidas.
- Evite agrupar alterações não relacionadas em um mesmo commit.
- Separe refatorações, correções de bugs, novas funcionalidades e melhorias visuais sempre que possível.
- Atualizações de documentação diretamente relacionadas a uma alteração podem integrar o mesmo commit.
- Quando um commit envolver diferentes tipos de alterações relacionadas, utilize o emoji correspondente à sua finalidade principal.
- Analise as alterações efetivamente realizadas antes de sugerir uma mensagem de commit.
- Não inclua no título funcionalidades ou alterações que não tenham sido implementadas.

### 9.6. Procedimentos de versionamento

Ao concluir uma etapa ou atividade:

1. Revise as alterações realizadas.
2. Identifique os arquivos adicionados, modificados, renomeados ou removidos.
3. Informe as validações executadas e eventuais pendências.
4. Sugira uma mensagem de commit seguindo as convenções deste documento.
5. Aguarde autorização explícita antes de executar operações de versionamento.

Não execute comandos de commit, push, merge, rebase, reset ou outras operações que modifiquem o histórico ou o estado do repositório sem autorização explícita.

Não inclua automaticamente alterações realizadas pelo desenvolvedor que estejam fora do escopo da atividade atual.

A decisão final sobre a criação, organização e publicação dos commits pertence ao desenvolvedor.