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