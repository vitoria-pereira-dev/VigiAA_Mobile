# VigiAA — Validação da refatoração de estilos

15/12/2026 · Etapa 10 · Commit auditado `281e0fc` · Comparação com `fd2d588`

**Parecer parcial.** A estrutura de estilos e os bundles passaram nas verificações realizadas. A validação funcional permanece aberta, em especial para teclado, autenticação, envio e telas estreitas. A auditoria não alterou o código do aplicativo.

## Verificações técnicas

| Verificação | Resultado |
|---|---|
| Estrutura e sintaxe | 44 arquivos JavaScript analisados com Babel, incluindo App.js e todo o diretório src. Todos alcançáveis pelo ponto de entrada. |
| Dependências | 126 referências locais resolvidas, incluindo 37 referências a recursos não JavaScript. Nenhum ciclo local detectado. |
| Navegação | 16 rotas registradas. Os 11 destinos literais distintos de navigate e replace foram encontrados. |
| Estilos e Theme | 234 definições em StyleSheet, 220 com uso ativo. Das 90 constantes do Theme, 88 têm referência. Nenhuma chave ausente. Incluídos os nomes dinâmicos das linhas de Prevenção. |
| Exportação | Expo local em modo offline, com saída temporária. Android e iOS geraram bundles de 1.717 módulos cada. Não houve execução em dispositivo iOS. |
| Testes do projeto | Sem script test ou suíte rastreada. O script expo lint está declarado, mas o ESLint e sua configuração local estão ausentes. Nenhuma dependência instalada. |
| Git | Árvore limpa no início. A comparação histórica com fd2d588 identificou espaço no fim da linha 53 de LoginScreen.styles.js. A revisão das mudanças de código foi direcionada a estilos, rotas, formulários e chamadas de API. |

## Perfis de teste

No emulador Android (1080 × 2400, escala 1,0), foram usadas as telas disponíveis na sessão existente. A versão foi identificada pelo comportamento do rótulo corrigido. Não houve logout, edição de perfil, envio de formulários ou solicitação de permissões.

| Área | Confirmado | Pendente |
|---|---|---|
| Prevenção | “Reservatórios” foi exibido completo em uma linha. A caixa do texto mediu 167 × 37 pixels, ante 171 × 73 na medição anterior. Retorno à aba Explorar. | Outras larguras e fonte ampliada, legibilidade das 12 ligações e demais modais. |
| Sintomas | Cabeçalho, rolagem e última legenda acessível por inteiro. | Escala ampliada e tela estreita. |
| Notícias | Lista, abertura do detalhe, cabeçalho e retorno. | Paginação com mais de uma página, carregamento e erro. |
| Abas | Acesso a Novo, Perfil, Explorar e Início. Retorno a Início. | Interações avançadas, contraste das abas inativas, dados e legendas de gráficos. |
| Autenticação | Alteração de senha acessível pelo Perfil, cabeçalho e três campos. | Login, recuperação e cadastro em execução, sessão e estados de erro e sucesso. |
| Formulários | Caso e Foco acessíveis por Novo. Foco confirmado nos campos de nascimento e descrição. | Caso positivo em execução, GPS e permissões, anexos, envio e retorno. |
| Teclado | Testada a opção de teclado virtual com teclado físico. Configuração original restaurada para 0. | O Android indicou teclado ativo, mas a área medida foi de zero pixels. Não foi possível confirmar deslocamento automático nem rolagem manual com teclado ocupando espaço. |

Também foram executados 12 testes isolados em memória com os manipuladores extraídos do código e dependências simuladas. Todos passaram. Foram verificados campos vazios nas quatro telas de autenticação e nos três formulários, senhas divergentes no cadastro e na alteração de senha e ausência sucessiva de CPF, telefone e local no caso positivo. Nenhum teste acionou a API. Esses resultados não cobrem renderização ou integração com o servidor.

## Achados da auditoria inicial, antes da limpeza

- **14 estilos sem uso ativo.** ChangePasswordScreen, PositiveCaseFormScreen e SintomasScreen têm `header`, `backButton` e `headerTitle`. PositiveCaseFormScreen também tem `textArea`. PrevencaoScreen mantém `modalButtonSecondary` e `modalButtonSecondaryText`. ExploreTab tem `bannerOverlay` e `bannerText` referenciados apenas em JSX comentado. Essa distinção explica o acréscimo de dois em relação à busca textual da Etapa 6.
- **Constantes e imports.** Sem referência ativa a `colors.error`, `typography.size.diagram` e `LINK_COLOR` de ExploreTab. Em SintomasScreen, MaterialCommunityIcons, LinearGradient e TouchableOpacity estão importados sem uso.
- **Cinco grupos com propriedades idênticas.** A comparação ordenou as propriedades dos estilos ativos e preservou os nomes das constantes. Revisar primeiro `LoginScreen.registerText` e `RegisterScreen.footerText`. Avaliar separadamente `ExploreTab.listIcon` e `ProfileTab.menuIcon`. Os outros grupos reúnem `buttons.primaryText / PrevencaoScreen.infoBoxTitle / ExploreTab.listTitle`, `texts.authTitle / HomeTab.cardValue` e `MainApp.headerLeft / ExploreTab.listLeft`. As funções distintas justificam manter estilos separados até nova decisão.
- **Estilo dinâmico.** A opacidade inline de ProfileTab depende de isReadOnly. Não foi identificada necessidade de transformá-la em estilo global.

## Etapa 10.2 — Resultado da limpeza

| Indicador | Antes | Depois |
|---|---:|---:|
| Definições de estilos | 234 | 220 |
| Sem referência ativa | 14 | 2 |
| Constantes do Theme | 90 | 88 |
| Constantes do Theme sem uso | 2 | 0 |
| Importações sem uso | 3 | 0 |
| Grupos idênticos com uso ativo | 5 | 3 |

Foram retirados 12 estilos obsoletos e preservados `bannerOverlay` e `bannerText`, usados apenas no trecho comentado de ExploreTab. Removidos `colors.error`, `typography.size.diagram`, `LINK_COLOR`, os três imports ociosos de Sintomas e os nomes do Theme que perderam o uso após a limpeza. Corrigido o espaço final em LoginScreen.styles.js.

Quatro estilos locais deram lugar a `texts.authPrompt` e `layout.listIcon`. As oito referências JSX alteradas mantêm as mesmas propriedades. Os três grupos restantes têm finalidades distintas (rótulos de ação e títulos, título e valor de indicador, alinhamento do cabeçalho e de listas).

A nova verificação dos 44 arquivos não encontrou ciclos locais, caminhos quebrados, destinos literais de navegação desconhecidos ou referências ausentes no Theme e nos estilos. Exportações concluídas para Android (1.715 módulos) e iOS (1.719 módulos). Os testes em dispositivo e os 12 cenários de validação acima pertencem à auditoria inicial. Não foram repetidos após a limpeza.

## Como concluir a validação

1. Usar dispositivo com teclado virtual ocupando espaço e confirmar o limite superior do teclado. Focar o último campo, verificar sua visibilidade, rolar nas duas direções e retornar pelo cabeçalho. Repetir nos formulários e na autenticação.
2. Em ambiente de teste, cobrir os fluxos autenticados e de cadastro, simular sucesso e falha de envio, acessar Caso Positivo e verificar permissões e anexos descartáveis.
3. Repetir as telas críticas em largura próxima de 320 e fonte ampliada. Conferir gráficos, paginação com várias páginas e contraste das abas. Registrar a versão testada e os resultados por plataforma.
4. Conferir os rodapés de Login e Cadastro e os ícones de Explorar e Perfil na versão após a limpeza.
