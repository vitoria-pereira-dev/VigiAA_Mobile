# VigiAA — Mapeamento dos padrões visuais

Etapa 6 · 15/12/2026 · Base analisada em `a6be669`

A maior oportunidade de reutilização está em CaseFormScreen e FocusFormScreen. Os dois formulários compartilham 17 definições idênticas, inclusive os campos de endereço, o botão de GPS e o envio. A largura dos rótulos deve continuar específica de cada tela.

## Escopo e método

Foram analisados os 16 arquivos em `src/styles/` e seus consumidores. Das 284 chaves de StyleSheet, 272 têm referência identificada. A busca inclui os nomes de linhas usados dinamicamente por `styles[item.lineStyle]` em Prevenção. Uma referência no código não comprova que o elemento aparece em execução.

As frequências contam declarações nos 272 estilos referenciados, uma vez por propriedade, independentemente de quantas vezes o componente é renderizado. Variantes de escrita e expressões são mantidas separadas. Propriedades JSX e configurações externas ao StyleSheet são relatadas à parte. Não houve mudança visual nem teste de renderização nesta etapa.

| Arquivo em src/styles | Declarados | Referenciados |
| --- | --- | --- |
| `navigation/MainApp.styles.js` | 4 | 4 |
| `screens/Auth/ChangePasswordScreen.styles.js` | 9 | 6 |
| `screens/Auth/ForgotPasswordScreen.styles.js` | 12 | 12 |
| `screens/Auth/LoginScreen.styles.js` | 30 | 30 |
| `screens/Auth/RegisterScreen.styles.js` | 12 | 12 |
| `screens/Forms/CaseFormScreen.styles.js` | 21 | 21 |
| `screens/Forms/FocusFormScreen.styles.js` | 29 | 29 |
| `screens/Forms/PositiveCaseFormScreen.styles.js` | 11 | 7 |
| `screens/Main/NoticiaScreen.styles.js` | 9 | 9 |
| `screens/Main/NoticiasScreen.styles.js` | 20 | 20 |
| `screens/Main/PrevencaoScreen.styles.js` | 45 | 43 |
| `screens/Main/SintomasScreen.styles.js` | 13 | 10 |
| `screens/Tabs/ExploreTab.styles.js` | 21 | 21 |
| `screens/Tabs/HomeTab.styles.js` | 19 | 19 |
| `screens/Tabs/NewTab.styles.js` | 10 | 10 |
| `screens/Tabs/ProfileTab.styles.js` | 19 | 19 |

## Padrões e diferenças a preservar

| Área | Evidência | Uso futuro |
| --- | --- | --- |
| Layout | Nove containers com flex 1 e #FFF. ChangePasswordScreen usa #FFFFFF. Os três Forms e HomeTab usam #F5F5F5. | Separar fundos branco e cinza. Preservar os valores originais durante a extração. |
| Formulários de caso e foco | Linhas com altura mínima 60 e borda inferior 1 em #F0F0F0. Rótulos de tamanho 12 em negrito, largura 110 em Caso e 100 em Foco. | Compartilhar a linha e manter a largura local. Preservar a sobreposição de estilos da descrição em Foco. |
| Campos de autenticação | Cadastro e recuperação usam altura 50, raio 12 e fundo #FAFAFA. A margem inferior é 12 no cadastro e 15 na recuperação. | Separar espaçamento externo do campo. O login usa um contêiner com ícone. |
| Alteração de senha e caso positivo | Campos idênticos com altura 50, raio 8 e borda 1 em #CCC. Botões idênticos com fundo #3AC0ED e altura 50. | Avaliar bases comuns em forms e buttons. |
| Ações principais | Caso e Foco usam altura 55, raio 8 e #3AC0ED. Cadastro e recuperação usam altura 50, raio 12 e #000. Login usa padding 15 e raio 8. | Manter variantes, sem impor altura única. |
| Textos | 14 e 16 concentram 39 das 70 declarações de tamanho. Links de autenticação usam #1D76D2. Notícias usa #0077B6 em fundos. | Distinguir títulos, rótulos, links e ações mesmo quando têm propriedades iguais. |
| Bordas | Os raios literais 8 e 12 predominam. Em Prevenção, 21 espessuras e 9 raios usam constantes da ilustração. | Manter a geometria do diagrama separada das bordas de cartões e campos. |

## Frequências por propriedade

Cada par mostra valor × ocorrências. Margens e preenchimentos incluem todas as direções. Espessuras e raios incluem lados e cantos individuais. Cores abrangem texto, fundo, borda e outras propriedades terminadas em Color.

### Cores (185)

`#000` × 39 · `#FFF` × 35 · `#333` × 20 · `#F0F0F0` × 12 · `#3AC0ED` × 10 · `#F5F5F5` × 7 · `#666` × 6 · `#E0E0E0` × 6 · `#CCC` × 5 · `#1D76D2` × 4 · `#777` × 4 · `#999` × 3 · `#EEE` × 3 · `red` × 3 · `rgba(0,0,0,0.5)` × 3 · `#0077B6` × 2 · `#04183B` × 2 · `#222` × 2 · `#5c5c5c` × 2 · `#fafafa` × 2 · `#FAFAFA` × 2 · `#04183b36` × 1 · `#444` × 1 · `#555` × 1 · `#888` × 1 · `#D9534F` × 1 · `#E0F7FA` × 1 · `#e4e4e4` × 1 · `#E5E5E5` × 1 · `#f7f7f7` × 1 · `#FFFFFF` × 1 · `rgba(255, 255, 255, 0.7)` × 1 · `rgba(255,0,0,0.8)` × 1 · `transparent` × 1

### Tamanho de fonte (70)

`14` × 22 · `16` × 17 · `12` × 5 · `13` × 5 · `11` × 4 · `18` × 4 · `24` × 4 · `15` × 3 · `10` × 2 · `17` × 1 · `22` × 1 · `28` × 1 · `9` × 1

### Peso (53)

`bold` × 41 · `500` × 7 · `600` × 5

### Altura de linha (8)

`20` × 4 · `24` × 4

### Padding (77)

`15` × 20 · `20` × 13 · `10` × 6 · `12` × 6 · `40` × 5 · `25` × 4 · `30` × 4 · `100` × 3 · `18` × 2 · `2` × 2 · `5` × 2 · `0` × 1 · `16` × 1 · `4` × 1 · `45` × 1 · `50` × 1 · `6` × 1 · `6%` × 1 · `80` × 1 · `9` × 1 · `CONTAINER_PADDING` × 1

### Margem (85)

`10` × 25 · `20` × 19 · `15` × 17 · `5` × 7 · `8` × 6 · `12` × 2 · `30` × 2 · `35` × 2 · `14` × 1 · `16` × 1 · `25` × 1 · `4` × 1 · `auto` × 1

### Intervalo (14)

`4` × 5 · `10` × 3 · `12` × 3 · `5` × 2 · `8` × 1

### Espessura (48)

`1` × 21 · `ELEMENT_LINE_THICKNESS` × 21 · `0` × 3 · `2` × 2 · `3` × 1

### Raio (62)

`8` × 16 · `12` × 11 · `ELEMENT_LINE_RADIUS` × 9 · `60` × 6 · `10` × 4 · `15` × 3 · `16` × 2 · `20` × 2 · `50%` × 2 · `55` × 2 · `7` × 2 · `11` × 1 · `18` × 1 · `25` × 1

### Altura (73)

`50` × 14 · `100%` × 5 · `80` × 5 · `100` × 4 · `55` × 4 · `(IMAGE_HEIGHT * 0.37) - ELEMENT_BOX_SIZE_HEIGHT` × 2 · `(IMAGE_HEIGHT * 0.45) - ELEMENT_BOX_SIZE_HEIGHT` × 2 · `110` × 2 · `34` × 2 · `35%` × 2 · `45` × 2 · `BANNER_WIDTH * 1.25` × 2 · `(IMAGE_HEIGHT * 0.248) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.275) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.34) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.35) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.38) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.432) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.47) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `(IMAGE_HEIGHT * 0.5) - ELEMENT_BOX_SIZE_HEIGHT` × 1 · `0` × 1 · `1` × 1 · `130` × 1 · `16` × 1 · `20` × 1 · `24` × 1 · `25%` × 1 · `260` × 1 · `280` × 1 · `35` × 1 · `350` × 1 · `36` × 1 · `40` × 1 · `45%` × 1 · `55%` × 1 · `75%` × 1 · `auto` × 1 · `ELEMENT_BOX_SIZE_HEIGHT` × 1 · `IMAGE_HEIGHT` × 1

### Direção (27)

`row` × 27

### Alinhamento (56)

`center` × 54 · `flex-end` × 1 · `flex-start` × 1

### Distribuição (45)

`center` × 38 · `space-between` × 7

## Valores fora do StyleSheet

- Em sete telas de Auth e Forms, as 28 propriedades `placeholderTextColor` usam `#999`. São independentes das três declarações de `#999` no StyleSheet.
- Login, cadastro, recuperação e o cabeçalho de MainApp usam o gradiente `#3AC0ED` → `#72FC90`. Preservar orientação e dimensões de cada aplicação.
- A barra de abas calcula altura e preenchimento com a área segura. Os gráficos de HomeTab possuem configurações próprias e funções de cor com opacidade. Manter também a largura calculada do carrossel e o posicionamento dos pontos em Prevenção.
- As setas de paginação em NoticiasScreen alternam entre `#BBB` e `#333`. ProfileTab alterna a opacidade entre 0.3 e 1. As condições continuam nos componentes.
- `LINK_COLOR` em ExploreTab não tem uso local identificado. Revisar separadamente.

## Duplicações exatas

38 grupos abrangem 94 definições referenciadas. 37 grupos atravessam arquivos. A comparação ordena as propriedades, ignora diferenças de espaçamento e conserva os valores escritos. Igualdade de aparência não implica finalidade comum. A tabela usa o nome do componente seguido da chave do estilo.

| Ocorrências | Referências | Propriedades |
| --- | --- | --- |
| 9 | `ForgotPasswordScreen.container`<br>`LoginScreen.container`<br>`RegisterScreen.container`<br>`NoticiaScreen.container`<br>`NoticiasScreen.container`<br>`SintomasScreen.container`<br>`ExploreTab.container`<br>`NewTab.container`<br>`ProfileTab.container` | `backgroundColor: '#FFF'`, `flex: 1` |
| 6 | `ChangePasswordScreen.buttonText`<br>`CaseFormScreen.submitButtonText`<br>`FocusFormScreen.submitButtonText`<br>`PositiveCaseFormScreen.submitButtonText`<br>`PrevencaoScreen.infoBoxTitle`<br>`ExploreTab.listTitle` | `color: '#000'`, `fontSize: 16`, `fontWeight: 'bold'` |
| 4 | `ForgotPasswordScreen.buttonText`<br>`LoginScreen.loginButtonText`<br>`RegisterScreen.registerButtonText`<br>`ExploreTab.bannerText` | `color: '#FFF'`, `fontSize: 16`, `fontWeight: 'bold'` |
| 4 | `CaseFormScreen.container`<br>`FocusFormScreen.container`<br>`PositiveCaseFormScreen.container`<br>`HomeTab.container` | `backgroundColor: '#F5F5F5'`, `flex: 1` |
| 3 | `ForgotPasswordScreen.title`<br>`RegisterScreen.title`<br>`HomeTab.cardValue` | `color: '#000'`, `fontSize: 24`, `fontWeight: 'bold'` |
| 3 | `ForgotPasswordScreen.instructionText`<br>`LoginScreen.modalText`<br>`PrevencaoScreen.modalText` | `color: '#666'`, `fontSize: 14`, `lineHeight: 20`, `marginBottom: 20`, `textAlign: 'center'` |
| 3 | `ForgotPasswordScreen.backLinkText`<br>`LoginScreen.registerLink`<br>`RegisterScreen.loginLink` | `color: '#1D76D2'`, `fontWeight: 'bold'` |
| 2 | `MainApp.headerLeft`<br>`ExploreTab.listLeft` | `alignItems: 'center'`, `flexDirection: 'row'` |
| 2 | `ChangePasswordScreen.formContainer`<br>`PositiveCaseFormScreen.formContainer` | `padding: 20` |
| 2 | `ChangePasswordScreen.label`<br>`PositiveCaseFormScreen.label` | `color: '#333'`, `fontSize: 14`, `fontWeight: 'bold'`, `marginBottom: 5`, `marginTop: 10` |
| 2 | `ChangePasswordScreen.input`<br>`PositiveCaseFormScreen.input` | `backgroundColor: '#FFF'`, `borderColor: '#CCC'`, `borderRadius: 8`, `borderWidth: 1`, `color: '#000'`, `height: 50`, `marginBottom: 10`, `paddingHorizontal: 15` |
| 2 | `ChangePasswordScreen.button`<br>`PositiveCaseFormScreen.submitButton` | `alignItems: 'center'`, `backgroundColor: '#3AC0ED'`, `borderRadius: 8`, `height: 50`, `justifyContent: 'center'`, `marginTop: 20` |
| 2 | `ForgotPasswordScreen.headerGradient`<br>`RegisterScreen.headerGradient` | `alignItems: 'center'`, `borderBottomLeftRadius: 60`, `borderBottomRightRadius: 60`, `height: '35%'`, `justifyContent: 'center'`, `padding: 20` |
| 2 | `ForgotPasswordScreen.logo`<br>`RegisterScreen.logo` | `height: 80`, `marginBottom: 5`, `resizeMode: 'contain'`, `width: 80` |
| 2 | `ForgotPasswordScreen.subtitle`<br>`RegisterScreen.subtitle` | `color: '#000'`, `fontSize: 15`, `fontWeight: '600'` |
| 2 | `LoginScreen.registerContainer`<br>`RegisterScreen.footerContainer` | `flexDirection: 'row'`, `justifyContent: 'center'` |
| 2 | `LoginScreen.modalOverlay`<br>`PrevencaoScreen.modalOverlay` | `alignItems: 'center'`, `backgroundColor: 'rgba(0,0,0,0.5)'`, `flex: 1`, `justifyContent: 'center'` |
| 2 | `LoginScreen.modalContent`<br>`PrevencaoScreen.modalContent` | `alignItems: 'center'`, `backgroundColor: '#FFF'`, `borderRadius: 12`, `elevation: 5`, `padding: 25`, `width: '85%'` |
| 2 | `CaseFormScreen.scrollContent`<br>`FocusFormScreen.scrollContent` | `paddingBottom: 40`, `paddingHorizontal: 20`, `paddingTop: 20` |
| 2 | `CaseFormScreen.gpsButton`<br>`FocusFormScreen.gpsButton` | `alignItems: 'center'`, `backgroundColor: '#3AC0ED'`, `borderRadius: 8`, `flexDirection: 'row'`, `justifyContent: 'center'`, `marginBottom: 15`, `marginHorizontal: 30`, `paddingVertical: 12` |
| 2 | `CaseFormScreen.gpsButtonText`<br>`FocusFormScreen.gpsButtonText` | `color: '#FFF'`, `fontSize: 14`, `fontWeight: 'bold'` |
| 2 | `CaseFormScreen.mandatoryText`<br>`FocusFormScreen.mandatoryText` | `color: '#333'`, `fontSize: 11`, `marginBottom: 15` |
| 2 | `CaseFormScreen.gpsIcon`<br>`FocusFormScreen.gpsIcon` | `marginRight: 8` |
| 2 | `CaseFormScreen.requiredMark`<br>`FocusFormScreen.requiredMark` | `color: 'red'` |
| 2 | `CaseFormScreen.cepIndicator`<br>`FocusFormScreen.cepIndicator` | `marginLeft: 8` |
| 2 | `CaseFormScreen.formContainer`<br>`FocusFormScreen.formContainer` | `borderTopColor: '#F0F0F0'`, `borderTopWidth: 1` |
| 2 | `CaseFormScreen.formRow`<br>`FocusFormScreen.formRow` | `alignItems: 'center'`, `borderBottomColor: '#F0F0F0'`, `borderBottomWidth: 1`, `flexDirection: 'row'`, `minHeight: 60` |
| 2 | `CaseFormScreen.input`<br>`FocusFormScreen.input` | `color: '#333'`, `flex: 1`, `fontSize: 14`, `height: 50`, `paddingVertical: 10` |
| 2 | `CaseFormScreen.pickerContainer`<br>`FocusFormScreen.pickerContainer` | `color: '#333'`, `flex: 1`, `justifyContent: 'center'` |
| 2 | `CaseFormScreen.pickerElement`<br>`FocusFormScreen.pickerElement` | `color: '#333'`, `fontSize: 14` |
| 2 | `CaseFormScreen.bairroWrapper`<br>`FocusFormScreen.bairroWrapper` | `flex: 1` |
| 2 | `CaseFormScreen.customBairroInput`<br>`FocusFormScreen.customBairroInput` | `color: '#333'`, `fontSize: 14`, `height: 50`, `paddingVertical: 10` |
| 2 | `CaseFormScreen.submitButton`<br>`FocusFormScreen.submitButton` | `alignItems: 'center'`, `backgroundColor: '#3AC0ED'`, `borderRadius: 8`, `height: 55`, `justifyContent: 'center'`, `marginTop: 35` |
| 2 | `NoticiaScreen.emptyText`<br>`NoticiasScreen.messageText` | `color: '#777'`, `fontSize: 14`, `textAlign: 'center'` |
| 2 | `NoticiasScreen.paginationArrow`<br>`NoticiasScreen.paginationNumber` | `alignItems: 'center'`, `backgroundColor: '#F5F5F5'`, `borderRadius: 7`, `height: 34`, `justifyContent: 'center'`, `width: 34` |
| 2 | `ExploreTab.contentContainer`<br>`HomeTab.contentContainer` | `padding: 15`, `paddingBottom: 100` |
| 2 | `ExploreTab.listIcon`<br>`ProfileTab.menuIcon` | `marginRight: 15` |
| 2 | `ExploreTab.listSubtitle`<br>`NewTab.cardDescription` | `color: '#666'`, `fontSize: 13` |

## Sem referência local identificada

Revisar antes de qualquer remoção. Os 12 estilos abaixo foram preservados e excluídos das frequências.

| Componente | Chaves |
| --- | --- |
| ChangePasswordScreen | `header`, `backButton`, `headerTitle` |
| PositiveCaseFormScreen | `header`, `backButton`, `headerTitle`, `textArea` |
| PrevencaoScreen | `modalButtonSecondary`, `modalButtonSecondaryText` |
| SintomasScreen | `header`, `backButton`, `headerTitle` |

## Recomendações para as próximas etapas

1. Na Etapa 7, começar pelas cores com função clara, como ação principal, texto secundário, placeholder e fundo de formulário. Registrar as grafias equivalentes `#FFF` e `#FFFFFF`, bem como `#FAFAFA` e `#fafafa`. Manter distintos os tons próximos, como `#F0F0F0` e `#F5F5F5`.
2. Mapear tipografia, espaçamentos e bordas sem arredondar valores. Tamanhos 9 a 11 e contraste de textos secundários merecem avaliação visual posterior.
3. Na Etapa 8, priorizar os padrões comuns de Caso e Foco e os containers de página. Verificar a ordem dos estilos combinados e comparar as telas antes e depois.
4. Reservar mudanças de aparência para a Etapa 9. A validação individual pendente da Etapa 5 inclui teclado, rolagem e formulários.
