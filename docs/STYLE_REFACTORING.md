# Refatoração da Arquitetura de Estilos — VigiAA

## 1. Contextualização

O VigiAA é um aplicativo móvel desenvolvido em React Native com Expo. O projeto foi assumido quando já estava em desenvolvimento e apresenta estilos distribuídos entre os arquivos JavaScript das telas e da navegação.

A refatoração tem como finalidade separar as responsabilidades relacionadas à apresentação visual, à estrutura das interfaces e à lógica de funcionamento do aplicativo.

## 2. Objetivo geral

Implementar uma arquitetura de estilos centralizada, modular, consistente e de fácil manutenção, utilizando os recursos nativos do React Native.

## 3. Objetivos específicos

- Separar os estilos dos arquivos responsáveis pela estrutura e lógica das interfaces.
- Centralizar as constantes relacionadas à identidade visual.
- Identificar e eliminar duplicidades de estilos.
- Estabelecer padrões visuais reutilizáveis.
- Facilitar a manutenção e a evolução das interfaces.
- Garantir consistência visual entre telas e componentes.
- Preservar as funcionalidades existentes.
- Evitar a introdução de dependências externas desnecessárias.

## 4. Ambiente tecnológico

- Expo SDK 58;
- React Native 0.88.1;
- React 19.3.0;
- React Navigation 7;
- JavaScript;
- StyleSheet nativo do React Native.

As versões devem ser confirmadas no arquivo `package.json`.

## 5. Diagnóstico inicial

O projeto apresentava os seguintes arquivos relacionados ao gerenciamento de temas, aparentemente provenientes do template inicial do Expo:

- `src/global.css`;
- `src/constants/theme.ts`;
- `src/hooks/use-color-scheme.ts`;
- `src/hooks/use-color-scheme.web.ts`;
- `src/hooks/use-theme.ts`.

Após a análise de seus conteúdos e a realização de buscas por referências no projeto, foi constatado pelo desenvolvedor que esses arquivos não possuíam dependências externas ao conjunto analisado.

Os arquivos foram removidos, juntamente com os diretórios que ficaram vazios.

O diretório `components/` também foi removido, pois continha apenas arquivos vazios.

Não foram identificadas bibliotecas externas dedicadas à estilização, como NativeWind ou Styled Components.

## 6. Arquitetura proposta

A arquitetura adotará uma abordagem híbrida, utilizando o StyleSheet nativo do React Native, com constantes visuais centralizadas, estilos globais reutilizáveis e estilos específicos.

### 6.1. Estrutura de diretórios

```text
frontend/
├── docs/
│   └── STYLE_REFACTORING.md
├── src/
│   ├── navigation/
│   │   ├── AppNavigator.js
│   │   └── MainApp.js
│   ├── screens/
│   │   ├── Auth/
│   │   ├── Forms/
│   │   ├── Main/
│   │   └── Tabs/
│   └── styles/
│       ├── theme/
│       │   ├── colors.js
│       │   ├── typography.js
│       │   ├── spacing.js
│       │   ├── borders.js
│       │   └── index.js
│       ├── global/
│       │   ├── layout.js
│       │   ├── buttons.js
│       │   ├── forms.js
│       │   ├── texts.js
│       │   └── index.js
│       ├── navigation/
│       │   ├── AppNavigator.styles.js
│       │   └── MainApp.styles.js
│       └── screens/
│           ├── Auth/
│           │   ├── ChangePasswordScreen.styles.js
│           │   ├── ForgotPasswordScreen.styles.js
│           │   ├── LoginScreen.styles.js
│           │   └── RegisterScreen.styles.js
│           ├── Forms/
│           │   ├── CaseFormScreen.styles.js
│           │   ├── FocusFormScreen.styles.js
│           │   └── PositiveCaseFormScreen.styles.js
│           ├── Main/
│           │   ├── HomeScreen.styles.js
│           │   ├── NoticiaScreen.styles.js
│           │   ├── NoticiasScreen.styles.js
│           │   ├── PrevencaoScreen.styles.js
│           │   └── SintomasScreen.styles.js
│           └── Tabs/
│               ├── ExploreTab.styles.js
│               ├── HomeTab.styles.js
│               ├── NewTab.styles.js
│               └── ProfileTab.styles.js
├── AGENTS.md
├── App.js
├── app.json
└── package.json
```

A estrutura apresentada representa a organização pretendida ao final da refatoração.

Os arquivos devem ser criados conforme a necessidade de cada etapa. Não é necessário criar arquivos vazios ou arquivos de estilo para telas que não possuam estilos próprios.

O diretório `styles/components/` poderá ser criado futuramente, caso sejam implementados componentes reutilizáveis.

### 6.2. Theme

Localização: `src/styles/theme/`.

Responsável pelas constantes relacionadas à identidade visual do aplicativo, também denominadas Design Tokens.

Responsabilidades:

- Paleta de cores;
- Tipografia;
- Tamanhos e pesos de fontes;
- Espaçamentos;
- Espessuras de bordas;
- Raios de arredondamento;
- Outras constantes visuais identificadas durante a refatoração.

Os arquivos do Theme não devem utilizar `StyleSheet.create()` quando sua finalidade for exclusivamente definir constantes.

Os valores devem ser extraídos dos estilos existentes. Não deverá ser criada uma nova identidade visual arbitrariamente.

### 6.3. Global

Localização: `src/styles/global/`.

Responsável pelos estilos compartilhados entre diferentes telas e componentes.

Categorias inicialmente previstas:

- Layout;
- Botões;
- Formulários;
- Textos.

Os estilos globais devem utilizar `StyleSheet.create()` e consumir as constantes do Theme sempre que aplicável.

A criação de estilos globais deve ocorrer a partir da identificação de padrões efetivamente reutilizados.

### 6.4. Screens

Localização: `src/styles/screens/`.

Responsável pelos estilos específicos das telas.

A estrutura de diretórios deverá espelhar a organização de `src/screens/`, respeitando as categorias:

- Auth;
- Forms;
- Main;
- Tabs.

Cada tela poderá possuir um arquivo independente de estilos.

Exemplo:

```text
src/screens/Forms/CaseFormScreen.js
src/styles/screens/Forms/CaseFormScreen.styles.js
```

Os estilos específicos poderão consumir as constantes do Theme e ser combinados com estilos globais.

### 6.5. Navigation

Localização: `src/styles/navigation/`.

Responsável pelas configurações visuais relacionadas à navegação, quando aplicável.

Exemplos:

- Cores dos cabeçalhos;
- Tipografia dos títulos;
- Aparência das barras de navegação;
- Cores dos ícones;
- Configurações visuais das abas.

As configurações que não representam estilos válidos do React Native poderão ser exportadas como objetos JavaScript convencionais.

A definição das rotas e a lógica de navegação deverão permanecer em `src/navigation/`.

## 7. Convenções de desenvolvimento

### 7.1. Nomenclatura

- Arquivos específicos: `NomeDoArquivo.styles.js`;
- Arquivos globais: nomes descritivos em minúsculas;
- Arquivos do Theme: nomes descritivos em minúsculas;
- Propriedades de estilo: camelCase;
- Constantes visuais: nomes semânticos em inglês;
- Linguagem: JavaScript.

### 7.2. Exportações

Os estilos específicos deverão utilizar exportação padrão.

```javascript
import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  // Estilos específicos.
});
```

Os estilos globais deverão utilizar exportações nomeadas.

```javascript
import { StyleSheet } from 'react-native';

export const buttons = StyleSheet.create({
  // Estilos compartilhados.
});
```

Os arquivos do Theme deverão utilizar exportações nomeadas.

Os arquivos `index.js` poderão centralizar as exportações do respectivo diretório.

### 7.3. Importações

Exemplo de importação em uma tela:

```javascript
import styles from '../../styles/screens/Forms/CaseFormScreen.styles';
```

Exemplo de importação das constantes visuais:

```javascript
import { colors, spacing, typography } from '../../theme';
```

Os caminhos devem ser ajustados conforme a localização real de cada arquivo.

### 7.4. Hierarquia de dependências

A arquitetura deverá respeitar a seguinte hierarquia:

```text
Theme
  ↓
Global
  ↓
Screens / Navigation / Components
```

Os estilos específicos também poderão consumir diretamente o Theme.

O Theme não deverá depender de estilos globais ou específicos.

Os estilos globais não deverão depender de estilos específicos.

Dependências circulares deverão ser evitadas.

## 8. Restrições da refatoração

- Não instalar novas dependências.
- Não alterar regras de negócio.
- Não modificar a comunicação com o backend.
- Não alterar a estrutura das rotas.
- Não modificar funcionalidades existentes.
- Não migrar arquivos JavaScript para TypeScript.
- Não introduzir abstrações prematuras.
- Não criar componentes reutilizáveis sem necessidade identificada.
- Não modificar a aparência durante a etapa de extração dos estilos.
- Não substituir valores existentes por novos valores arbitrários.
- Não introduzir suporte ao Dark Mode sem autorização.
- Não remover arquivos sem verificar suas referências.
- Não sobrescrever alterações realizadas pelo desenvolvedor.
- Não avançar para uma nova etapa sem aprovação.

## 9. Preservação de comportamentos existentes

A refatoração deverá preservar:

- Navegação entre telas;
- Cabeçalhos padrão do React Navigation;
- Autenticação;
- Gerenciamento de sessão;
- Validação de formulários;
- Envio de informações;
- Permissões de localização;
- Comportamento do teclado;
- Rolagem manual e automática dos formulários;
- Estilos condicionais e dinâmicos;
- Comportamentos específicos de cada plataforma.

Especial atenção deverá ser dada à implementação existente do KeyboardAvoidingView.

O ajuste abaixo foi utilizado com sucesso para corrigir o comportamento da rolagem automática dos formulários quando o cabeçalho padrão do React Navigation está presente:

```javascript
import { useHeaderHeight } from '@react-navigation/elements';

const headerHeight = useHeaderHeight();
```

```jsx
<KeyboardAvoidingView
  style={styles.container}
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  keyboardVerticalOffset={headerHeight}
>
```

Essa implementação deverá ser preservada nas telas em que estiver presente.

## 10. Etapas da refatoração

### Etapa 1 — Diagnóstico da estrutura e dependências

**Status: Concluída.**

- [x] Analisar a estrutura de diretórios.
- [x] Analisar o package.json.
- [x] Identificar as tecnologias utilizadas.
- [x] Identificar a ausência de bibliotecas externas de estilização.

### Etapa 2 — Análise dos arquivos de tema existentes

**Status: Concluída.**

- [x] Analisar o global.css.
- [x] Analisar o theme.ts.
- [x] Analisar os hooks relacionados ao tema.
- [x] Identificar as dependências entre os arquivos.
- [x] Verificar referências externas.

### Etapa 3 — Limpeza de arquivos não utilizados

**Status: Concluída pelo desenvolvedor, com validação de execução pendente de confirmação.**

- [x] Remover arquivos de tema não utilizados.
- [x] Remover hooks não utilizados.
- [x] Remover o global.css.
- [x] Remover diretórios vazios.
- [ ] Confirmar a execução do aplicativo após a limpeza.

### Etapa 4 — Criação da estrutura de estilos

**Status: Estrutura concluída. Execução em dispositivo pendente.**

- [x] Verificar a estrutura atual do projeto.
- [x] Confirmar as alterações realizadas nas etapas anteriores.
- [x] Verificar o estado atual do Git.
- [ ] Validar a execução do aplicativo, quando possível.
- [x] Criar o diretório `src/styles/`.
- [x] Criar os subdiretórios necessários.
- [x] Espelhar as categorias existentes em `src/screens/`.
- [x] Validar a estrutura criada.

Não implementar constantes visuais ou extrair estilos nesta etapa.

### Etapa 5 — Extração dos estilos existentes

**Status: Extração concluída. Validação individual das telas pendente.**

- [x] Identificar os StyleSheets existentes.
- [x] Identificar estilos inline estáticos.
- [x] Identificar estilos dinâmicos e condicionais.
- [x] Criar os arquivos de estilo correspondentes.
- [x] Mover os estilos sem modificar seus valores.
- [x] Ajustar as importações.
- [x] Remover importações que se tornarem desnecessárias.
- [x] Preservar a lógica de funcionamento.
- [ ] Validar as telas individualmente.

A extração deverá ocorrer de maneira incremental, preferencialmente por categoria de telas.

### Etapa 6 — Mapeamento dos padrões visuais

**Status: Concluída.**

[Consultar o mapeamento dos padrões visuais](STYLE_MAPPING.md)

- [x] Identificar cores recorrentes.
- [x] Identificar tamanhos e pesos de fontes.
- [x] Identificar espaçamentos recorrentes.
- [x] Identificar bordas e arredondamentos.
- [x] Identificar padrões de layout.
- [x] Identificar padrões de botões.
- [x] Identificar padrões de formulários.
- [x] Identificar inconsistências visuais.
- [x] Documentar os resultados do levantamento.

Não alterar a aparência nesta etapa.

### Etapa 7 — Implementação do Theme

**Status: Implementada. Validação visual individual pendente.**

- [x] Definir a paleta de cores.
- [x] Definir a tipografia.
- [x] Definir os espaçamentos.
- [x] Definir as bordas.
- [x] Definir outras constantes necessárias.
- [x] Centralizar as exportações.
- [x] Substituir valores existentes pelas constantes correspondentes.
- [x] Validar a equivalência dos valores, a exportação Android e a navegação nas abas.
- [ ] Comparar visualmente as telas individuais.

Diferenças entre valores semelhantes não deverão ser eliminadas automaticamente sem aprovação.

### Etapa 8 — Implementação dos estilos globais

**Status: Consolidação concluída.**

- [x] Consolidar estilos de layout.
- [x] Consolidar estilos de botões.
- [x] Consolidar estilos de formulários.
- [x] Consolidar estilos de textos.
- [x] Identificar outras categorias necessárias.
- [x] Substituir estilos duplicados.
- [x] Validar a reutilização dos estilos.

### Etapa 9 — Padronização visual

**Status: Lotes A, B e C implementados. Validação visual parcial.**

[Diagnóstico e proposta de padronização](STYLE_STANDARDIZATION.md)

- [x] Revisar inconsistências identificadas.
- [x] Propor melhorias de consistência visual.
- [x] Apresentar as alterações propostas para aprovação.
- [x] Padronizar cores conforme o lote A.
- [x] Padronizar tipografia conforme o lote B.
- [x] Padronizar espaçamentos conforme o lote B.
- [x] Padronizar botões conforme o lote B.
- [x] Padronizar formulários conforme o lote B.
- [ ] Validar as alterações visuais.

Esta etapa poderá modificar a aparência do aplicativo mediante aprovação.

### Etapa 10 — Validação final

**Status: Auditoria e limpeza concluídas. Validação funcional parcial.**

[Resultados e pendências da validação](STYLE_VALIDATION.md)

- [ ] Revisar todos os arquivos modificados.
- [x] Verificar importações.
- [x] Verificar dependências circulares.
- [x] Verificar estilos duplicados.
- [x] Verificar estilos não utilizados.
- [ ] Validar as telas de autenticação.
- [ ] Validar as telas de formulários.
- [ ] Validar as telas principais.
- [ ] Validar as abas de navegação.
- [ ] Validar os cabeçalhos.
- [ ] Validar o comportamento do teclado.
- [ ] Validar a rolagem dos formulários.
- [x] Executar os testes e verificações disponíveis.
- [x] Documentar eventuais limitações.
- [x] Atualizar a documentação do projeto.

## 11. Critérios de conclusão

A refatoração será considerada concluída quando:

- Os estilos estáticos das telas estiverem separados dos arquivos responsáveis pela lógica e estrutura das interfaces.
- As constantes visuais estiverem centralizadas.
- Os padrões compartilhados estiverem organizados em estilos globais.
- Os estilos específicos estiverem organizados conforme a estrutura das telas.
- Os estilos dinâmicos permanecerem funcionais.
- Não existirem duplicidades desnecessárias.
- As funcionalidades existentes estiverem preservadas.
- As alterações estiverem devidamente validadas e documentadas.

## 12. Registro de progresso

Este documento deverá ser atualizado ao final de cada etapa aprovada.

O registro deverá informar:

- Etapa executada;
- Arquivos criados;
- Arquivos modificados;
- Arquivos removidos;
- Decisões técnicas;
- Validações realizadas;
- Pendências identificadas;
- Próxima etapa.

### Registro inicial

Etapas 1 e 2 concluídas.

Etapa 3 executada pelo desenvolvedor. A validação da execução do aplicativo após a limpeza ainda precisa ser confirmada.

Próxima etapa: criação da estrutura de estilos.

A implementação deverá ser iniciada somente após a análise do estado atual do projeto e a aprovação do desenvolvedor.

### Etapa 4 — Estrutura de estilos (14/12/2026)

- Diretório existente reaproveitado em `src/styles/`. Criados `theme/`, `global/`, `navigation/`, `screens/` e as quatro subpastas de `screens/` (`Auth`, `Forms`, `Main` e `Tabs`).
- Apenas este documento foi modificado no projeto. Nenhum arquivo criado ou removido. O Git passará a rastrear o conteúdo das pastas quando elas receberem arquivos.
- A comparação com `src/screens/` confirmou as quatro categorias. No commit de referência `fd2d588`, `HomeScreen.js` já estava ausente. A referência anterior a `react-logo.png` não foi encontrada em `src/` ou `App.js`.
- Exportação Android concluída com o Expo local (1.691 módulos e 68 recursos). O ADB não detectou dispositivo ou emulador conectado. A execução após a limpeza continua pendente.
- Próxima etapa mediante aprovação do desenvolvedor — extração incremental dos estilos existentes.

### Etapa 5 — Auth (14/12/2026)

- Extraídos os nove estilos de `src/screens/Auth/ChangePasswordScreen.js` para `src/styles/screens/Auth/ChangePasswordScreen.styles.js`. Nenhum arquivo removido.
- O bloco de estilos é idêntico ao original. JSX e lógica preservados. Mantidos os estilos sem uso local `header`, `backButton` e `headerTitle` para revisão posterior.
- Sintaxe, diff e exportação Android verificados. Testes visuais, teclado, rolagem e envio pendentes por ausência de dispositivo conectado.
- Extraídos os 12 estilos de `src/screens/Auth/ForgotPasswordScreen.js` para `src/styles/screens/Auth/ForgotPasswordScreen.styles.js`. Todos são usados. Sintaxe e exportação Android verificadas. Testes em dispositivo pendentes.
- Em 15/12/2026, os 29 estilos de `src/screens/Auth/LoginScreen.js` foram movidos para `src/styles/screens/Auth/LoginScreen.styles.js`. O negrito dos dois textos legais passou a usar `termsEmphasis`. Sintaxe, equivalência dos estilos e exportação Android verificadas. Testes em dispositivo pendentes.
- Em 15/12/2026, os 12 estilos de `src/screens/Auth/RegisterScreen.js` foram movidos para `src/styles/screens/Auth/RegisterScreen.styles.js`. Todos são usados. Sintaxe, equivalência dos estilos e exportação Android verificadas.
- Extração concluída nas quatro telas de Auth. Validação visual e funcional em dispositivo pendente.

### Etapa 5 — Forms (15/12/2026)

- Extraídos os estilos de `CaseFormScreen.js` (21), `FocusFormScreen.js` (29) e `PositiveCaseFormScreen.js` (11) de `src/screens/Forms/` para os respectivos arquivos `.styles.js` em `src/styles/screens/Forms/`. Nenhum arquivo removido.
- Mantidos os valores, a ordem dos estilos combinados e os ajustes de teclado. Em PositiveCaseFormScreen, preservados quatro estilos sem uso local para revisão posterior (`header`, `backButton`, `headerTitle` e `textArea`).
- Sintaxe, referências, equivalência e exportação Android verificadas. O emulador estava no login. A validação visual e funcional dos formulários permanece pendente.
- Próxima categoria prevista — Main.

### Etapa 5 — Main (15/12/2026)

- Extraídos os estilos de `NoticiaScreen` (9), `NoticiasScreen` (20), `PrevencaoScreen` (45) e `SintomasScreen` (13) de `src/screens/Main/` para os respectivos arquivos `.styles.js` em `src/styles/screens/Main/`. Nenhum arquivo removido.
- Os cálculos de dimensões e as 12 posições dos pontos interativos ficaram em `PrevencaoScreen.styles.js`. As condições da paginação continuam na tela de notícias.
- Preservados para revisão os estilos sem uso local `modalButtonSecondary` e `modalButtonSecondaryText` em Prevenção e `header`, `backButton` e `headerTitle` em Sintomas.
- Sintaxe, referências e exportação Android verificadas. Validação visual e funcional pendente.
- Próxima categoria prevista — Tabs.

### Etapa 5 — Tabs (15/12/2026)

- Extraídos os estilos de `ExploreTab` (21), `HomeTab` (19), `NewTab` (10) e `ProfileTab` (19) de `src/screens/Tabs/` para os arquivos correspondentes em `src/styles/screens/Tabs/`. Nenhum arquivo removido.
- O carrossel compartilha a largura calculada com o indicador de página. As configurações dos gráficos foram separadas em objetos JavaScript. A opacidade condicional continua no perfil. Removida a referência a `styles.scrollContent`, que já era indefinida.
- Sintaxe, referências e exportação Android verificadas. No emulador, a navegação entre as quatro abas foi confirmada por textos da interface, com retorno a Explorar. Ainda faltam comparação visual, interação com gráficos e carrossel e teste de edição com teclado.
- Próxima parte da Etapa 5 — navegação.

### Etapa 5 — Navigation (15/12/2026)

- Criado `src/styles/navigation/MainApp.styles.js` com os quatro estilos do cabeçalho, o gradiente, a aparência do sino e as opções da barra de abas. Atualizados `src/navigation/MainApp.js` e este documento. Nenhum arquivo removido.
- Mantidos o cálculo dos espaçamentos com `insets.bottom` e os componentes de navegação. `AppNavigator.js` contém apenas rotas, títulos e visibilidade de cabeçalhos, sem estilos próprios a extrair.
- Confirmada a equivalência das opções da barra para margens inferiores de 0, 1, 16, 24, 34 e 48. Exportação Android concluída. No emulador, as posições do título e das abas coincidiram antes e depois. A seleção passou de Perfil para Início, Novo, Explorar e voltou a Perfil.
- Extração concluída nas 15 telas e na navegação. Ainda faltam testes visuais e funcionais individuais, incluindo teclado e rolagem dos formulários. Próxima etapa prevista — mapeamento dos padrões visuais.

### Etapa 6 — Mapeamento dos padrões visuais (15/12/2026)

- Criado [STYLE_MAPPING.md](STYLE_MAPPING.md) e atualizado este registro. Nenhum arquivo removido. O código do aplicativo permaneceu intacto.
- Análise estática de 16 arquivos e seus consumidores no commit `a6be669`. Foram encontrados 284 estilos, 272 com referência e 38 grupos de definições idênticas.
- Os 12 estilos sem referência permanecem para revisão. A validação individual das telas da Etapa 5 continua pendente.
- Próxima etapa prevista — implementação do Theme.

### Etapa 7 — Implementação do Theme (15/12/2026)

- Base de comparação em `d460bdd`. Criados `colors.js`, `typography.js`, `spacing.js`, `borders.js` e `index.js` em `src/styles/theme/`, com exportações nomeadas. Atualizados os 16 arquivos de estilos, 13 telas com propriedades visuais e este registro. Nenhum arquivo removido.
- Foram substituídos 675 valores por referências a 88 constantes. Mantidas as grafias originais de cores equivalentes. Fórmulas responsivas, geometria da ilustração, valores específicos de componentes e funções de opacidade dos gráficos continuam locais.
- A comparação das árvores sintáticas dos 29 consumidores, após resolver os valores do Theme e retirar a nova importação, confirmou equivalência com os originais. Todas as constantes têm referência. O bundle Android foi gerado e as quatro abas exibiram conteúdo no emulador, com retorno a Início.
- Pendente a comparação visual individual, incluindo formulários, teclado e rolagem. O mapeamento da Etapa 6 continua como registro da versão anterior ao Theme.
- Próxima etapa prevista — estilos globais compartilhados.

### Etapa 8 — Estilos globais (15/12/2026)

- Base de comparação em `c83bd20`. Criados `layout.js` (8 estilos), `buttons.js` (7), `forms.js` (14), `texts.js` (6) e `index.js` em `src/styles/global/`. As quatro categorias cobrem os padrões selecionados. Atualizadas as 15 telas, seus 15 arquivos de estilos e este registro. Nenhum arquivo removido.
- 84 definições locais foram substituídas por 35 estilos compartilhados. A paginação de notícias passou a usar uma única definição local. O total passou de 284 para 234 definições (195 específicas das telas, 35 globais e 4 de navegação).
- Mantidos estilos sem uso identificado e estilos com funções distintas, mesmo quando os valores coincidem. As larguras dos rótulos de Caso e Foco continuam locais.
- Verificadas a equivalência de 368 referências diretas e a resolução das chaves dinâmicas da tela de prevenção. O bundle Android foi gerado. No emulador, as quatro abas exibiram conteúdo, com retorno a Início.
- Ainda faltam comparação visual individual e testes funcionais dos formulários, incluindo teclado e rolagem. Próxima etapa prevista — análise e proposta de padronização visual.

### Etapa 9 — Diagnóstico e propostas (15/12/2026)

- Criado [STYLE_STANDARDIZATION.md](STYLE_STANDARDIZATION.md) e atualizado este documento. Código e aparência preservados.
- Revisados os valores de contraste e os padrões de tipografia, espaçamento, controles e cabeçalhos no commit `f91af2d`. A validação individual em dispositivo continua pendente.
- Próxima decisão — aprovar ou ajustar o lote A antes de implementar mudanças de contraste. Os demais lotes aguardam avaliação separada.

### Etapa 9 — Lote A (15/12/2026)

- Alterados o Theme, dois arquivos globais, três arquivos de estilos de tela e sete telas. Atualizados os dois documentos desta etapa. Nenhum arquivo de código criado ou removido.
- Ajustados os 28 textos de exemplo, GPS, rodapé e modal do login, erro no gradiente, datas de notícias, exclusão de conta e indicação de obrigatoriedade. Mantidos os ícones não relacionados, as mensagens de lista vazia e a constante original `colors.error`, agora sem referências.
- Verificadas a sintaxe e oito combinações de contraste. Bundle Android gerado. Com Perfil aberto no emulador, a captura em memória continha a nova cor de exclusão e nenhum pixel da antiga. Retorno a Explorar confirmado.
- Pendente a conferência visual dos formulários, notícias, login e seus estados. Os lotes B e C ainda não foram aplicados.

### Etapa 9 — Lote B (15/12/2026)

- Base `9581a9f`. Atualizados os estilos globais de botões e formulários, os estilos de Login, Cadastro, Recuperação, Foco e Novo, as três telas de autenticação correspondentes, a aba Novo e os dois documentos da etapa. Nenhum arquivo criado ou removido.
- Aplicados os ajustes de tipografia, botões, campos e espaçamentos descritos em [STYLE_STANDARDIZATION.md](STYLE_STANDARDIZATION.md).
- Sintaxe e exportação Android verificadas. Conferidos a aba Novo, o formulário de foco, a abertura do teclado e o retorno a Início. Validação visual de autenticação, fonte ampliada, tela estreita e rolagem pendente.
- Próxima decisão — avaliar o lote C antes da implementação.

### Etapa 9 — Lote C (15/12/2026)

- Base `0d2d253`. Alteradas as telas de Prevenção, Sintomas e Foco, seus estilos e o arquivo de estilos de Notícias. Atualizados os dois documentos da etapa. Nenhum arquivo criado ou removido no projeto.
- Sintaxe e exportação Android verificadas. Os resultados de geometria, navegação, legibilidade e as limitações do emulador estão no [relatório do lote C](STYLE_STANDARDIZATION.md#resultado-do-lote-c).
- Ainda faltam testes de fonte ampliada, anexos, paginação com vários resultados e revisão visual dos gráficos. Próxima etapa prevista — validação final.

### Etapa 10 — Auditoria inicial (15/12/2026)

- Criado [STYLE_VALIDATION.md](STYLE_VALIDATION.md) e atualizado o checklist. Nenhum arquivo de código alterado ou removido.
- Sintaxe, grafo local, referências, duplicações, exportação Android e iOS e 12 cenários isolados de validação conferidos. Testes parciais de interface no Android.
- A etapa permanece aberta para os testes funcionais e visuais identificados no relatório.

### Etapa 10.2 — Limpeza final

- Removidos 12 estilos, três constantes e três importações ociosas. Preservados os dois estilos do banner comentado. Compartilhados os textos auxiliares de autenticação e o espaçamento dos ícones de lista.
- Alterados 17 arquivos em `src/` e atualizados os dois documentos da etapa. Nenhum arquivo de código criado ou excluído.
- Auditoria estática e exportações Android e iOS concluídas. [Resultados após a limpeza](STYLE_VALIDATION.md#etapa-102--resultado-da-limpeza). A validação funcional complementar permanece em aberto.

### Etapa 10.3 — Validação funcional complementar

- Base `910e87d`. Atualizados este registro e [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Nenhum código do aplicativo modificado.
- Conferidos os ícones após a limpeza, seis árvores de componentes simuladas e 39 cenários isolados de manipuladores. Em um deles, o envio de imagem com retorno HTTP 500 gerou confirmação indevida de sucesso. Comportamento anterior à refatoração.
- Validação parcial. Faltam os testes de teclado com altura efetiva, responsividade e integração descritos no relatório. A correção do envio de anexos está fora da alteração de estilos.

### Etapa 10.3 — Reverificação de 16/12/2026

- Atualizados este registro e [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Preservadas as anotações locais. Nenhum código modificado.
- Oito combinações de autenticação e onze cenários de seleção e remoção de anexos passaram em simulação. Reproduzida a confirmação indevida de sucesso com HTTP 403, 413 e 500 em testes isolados.
- O teclado flutuante no emulador não reservou altura inferior. A validação funcional permanece parcial. A correção dos uploads exige decisão separada antes de alterar a lógica de envio.

### Correção funcional de 16/12/2026 — Imagens de foco

Após aprovação separada, FocusFormScreen.js passou a verificar cada resposta HTTP e a permitir reenvio das imagens pendentes para o mesmo foco enquanto a tela estiver aberta. A validação visual da etapa 10.3 continua parcial.

### Etapa 10.3 — Retomada após d30a877

Validação parcial no Android. O reenvio de anexos passou nos dois cenários de integração. O teste de 320 dp com fonte a 130% revelou cortes no Login e sobreposição no Cadastro com teclado ancorado. Reprodução e resultados em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Nenhum estilo alterado nesta rodada.

### Etapa 10.3 — Ajustes de autenticação em 16/12/2026

Em src/styles/global/layout.js, authFooter permite quebra de linha e authHeader usa altura mínima de 35% para acomodar o conteúdo. Em src/screens/Auth/LoginScreen.js, a indicação do primeiro campo passou a “Usuário ou e-mail”. A escala de fonte do sistema e a lógica de autenticação foram preservadas. Login e Cadastro retestados em 320 dp a 100% e 130% no Android. Resultados e pendências em [STYLE_VALIDATION.md](STYLE_VALIDATION.md).

### Etapa 10.3 — Formulários internos em 16/12/2026

Caso, Foco e Caso Positivo foram avaliados no Android em 320 dp nas escalas de 100% e 130%. Pendências de apresentação no botão de GPS, instruções de endereço e título de Caso Positivo. A validação com teclado ancorado continua aberta. Detalhes em [STYLE_VALIDATION.md](STYLE_VALIDATION.md).

### Etapa 10.3 — Responsividade dos formulários em 16/12/2026

Ajustados o espaçamento e a quebra de linha do botão de GPS em src/styles/global/buttons.js. Simplificadas as instruções de endereço em CaseFormScreen.js e FocusFormScreen.js. A indicação de que o município deve ser escolhido primeiro foi mantida no rótulo de acessibilidade do seletor de bairro. Em AppNavigator.js, o título passou a Caso Positivo. Reteste visual em 320 dp com fontes a 100% e 130% registrado em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). A etapa permanece parcial.

### Etapa 10.3 — Validação de Main em 16/12/2026

Verificadas Prevenção, Sintomas, Notícias e a leitura do artigo em 320 dp no Android. Reservatórios permaneceu inteiro. Outras palavras foram divididas em Prevenção e Sintomas. A paginação com dez itens fictícios funcionou em duas linhas. Resultados em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Nenhuma alteração de código nesta rodada.

### Etapa 10.3 — Ajustes de Main em 16/12/2026

PrevencaoScreen.js separa as linhas de dois rótulos do diagrama sem alterar os títulos dos modais. SintomasScreen.js e SintomasScreen.styles.js adaptam a grade à largura e à escala da fonte. NoticiasScreen.styles.js redistribui a paginação mantendo botões de 48 dp. Reteste em 320 dp no Android registrado em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). A etapa 10.3 continua parcial.

### Etapa 10.3 — Validação de Tabs em 16/12/2026

As quatro abas foram verificadas em 320 dp no Android com dados locais. Identificadas pendências nos gráficos, nos cartões de Novo, nos indicadores do carrossel, na leitura dos campos de Perfil e no contraste das abas inativas. Resultados em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Nenhuma alteração permanente de código nesta rodada.

### Etapa 10.3 — Validação de Tabs em 17/12/2026

As quatro abas foram verificadas em 320 dp com fontes a 100% e 130% no Android. Navegação e carrossel funcionaram. Pendentes os ajustes visuais de gráficos, cartões, indicadores e perfil. Ao trocar de ano, a ausência de séries na resposta manteve valores anteriores nos gráficos. Reprodução com dados fictícios em [STYLE_VALIDATION.md](STYLE_VALIDATION.md). Nenhuma alteração permanente de código nesta rodada.

### Pausa da etapa 10.3 em 17/12/2026

Por decisão do responsável pelo projeto, as correções de Tabs ficaram para o retorno das férias. Os lotes A e B permanecem pendentes. Consultar a [lista de pendências e os critérios de reteste](STYLE_VALIDATION.md#pendências-de-tabs-para-o-retorno-das-férias) antes de retomar.
