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

## Etapa 10.3 — Validação complementar após a limpeza

Base de código `910e87d`. A auditoria inicial e os testes abaixo ocorreram em momentos diferentes. Os testes complementares foram executados em memória, sem instalar pacotes nem enviar dados reais.

### Achado prioritário — confirmação incorreta de anexos

Em [FocusFormScreen.js](../src/screens/Forms/FocusFormScreen.js#L322), a tela aguarda o upload de cada imagem e ignora o status retornado. Após o laço, a linha 339 anuncia sucesso e volta à tela anterior. O comportamento já existia em `fd2d588`. O módulo Android instalado de expo-file-system/legacy entrega o status HTTP no resultado de uploadAsync.

| Simulação após a criação do foco | Resultado |
|---|---|
| Dois uploads com status 201 | A tela percorreu os dois anexos, informou sucesso e voltou. |
| Exceção no upload | A tela informou erro e permaneceu no formulário. A mensagem não distingue o foco já criado do anexo que falhou. |
| Upload resolvido com status 500 | **Falha.** A tela informou sucesso e voltou apesar da rejeição do anexo. |

Reprodução isolada: simular resposta positiva na criação com identificador fictício e fazer uploadAsync resolver com `{ status: 500 }`. Verificar o alerta e a chamada a goBack. Não houve envio ao backend. Recomenda-se validar cada resposta, informar o sucesso parcial e evitar recriar o foco em uma nova tentativa. Tratar em correção funcional separada.

### Testes dos manipuladores

Os testes executaram as funções extraídas por análise sintática, com rede, armazenamento, navegação e APIs nativas simulados. Os 37 cenários da tabela passaram. Os dois testes adicionais de falha de upload estão descritos acima, com uma falha observada.

| Grupo | Cenários | Resultado |
|---|---:|---|
| Login, cadastro, recuperação, alteração de senha, Caso, Foco e Caso Positivo | 21 | Sucesso, rejeição HTTP e indisponibilidade de rede para cada operação. |
| Conta inativa e transição para Caso Positivo | 2 | Abertura do modal e navegação após confirmar o alerta. |
| GPS de Caso e Foco | 4 | Permissão concedida e negada com respostas simuladas. |
| Galeria, câmera e remoção | 5 | Concessão, recusa e remoção por índice com imagens fictícias. |
| Paginação | 5 | Com três páginas, a segunda aceita a primeira e a terceira e ignora 0, 2 e 4. |

### Conferência das interfaces

- **No Android**, os três ícones de Explorar e os três de Perfil estavam presentes e alinhados em cada lista. No formulário de Foco, o último campo recebeu foco. O teclado continuou com área reservada de zero pixels. A presença do foco não comprova a rolagem com teclado ocupando espaço.
- **Em memória**, foram avaliadas seis árvores de componentes com controles nativos simulados. Conferidos os campos das quatro telas de autenticação, a cor #666 dos dois rodapés, os três campos e seis itens do seletor de Caso Positivo e os seis controles de Notícias para dez registros fictícios (quatro páginas e duas setas). A árvore não mede o desenho final no dispositivo.
- **Ainda pendente**, validar os rodapés em execução, teclado com altura efetiva, telas estreitas, fonte ampliada, gráficos, múltiplas páginas reais, permissões nativas, anexos e integração em ambiente de teste. Não houve logout nem alteração de dados da sessão.

### Reverificação de 16/12/2026

Base `910e87d`. Esta rodada repete parte dos cenários anteriores e não deve ser somada à contagem anterior. Os testes foram executados em memória, sem instalar dependências, enviar dados ou alterar a sessão.

| Verificação | Resultado |
|---|---|
| Autenticação em ambiente simulado | Oito combinações passaram. Login, Cadastro, Recuperação e Alteração de senha foram avaliados com as opções de Android e iOS. Conferidos quantidade de campos, cor dos textos de exemplo, comportamento declarado do teclado e, onde aplicável, deslocamento do cabeçalho. Conferidos também a cor dos rodapés e os destinos dos links entre Login e Cadastro. Não houve renderização nativa dessas telas nesta rodada. |
| Anexos em ambiente simulado | Onze cenários passaram. Para galeria e câmera foram testados permissão negada, cancelamento, adição a partir de quatro itens e bloqueio ao atingir cinco. A remoção preservou os demais itens nos índices 0, 2 e 4. |
| Envio após criação simulada do foco | Dois retornos 201 produziram sucesso. Uma exceção gerou erro. As respostas 500, 201 seguido de 413 e 403 seguido de 201 produziram sucesso indevido e retorno à tela anterior. A correção funcional segue pendente. |
| Teclado no Android | O campo de descrição de Foco recebeu foco. O Gboard exibiu uma barra lateral e depois um teclado flutuante. O Android registrou o intervalo vertical de 2400 a 2400 pixels, sem área inferior ocupada. A configuração de teclado físico foi restaurada para 0 e o aplicativo voltou a Início. |

**Critério de reteste dos anexos.** Após a criação do foco, verificar cada status HTTP. Simular rejeição do primeiro, do último e de todos os anexos, bem como uma exceção de rede. Informar o resultado parcial e impedir a criação de um segundo foco ao repetir o envio. Confirmar o fluxo de sucesso com e sem imagens. Nenhuma correção foi aplicada na etapa de validação.

## Como concluir a validação

1. Usar dispositivo com teclado virtual ocupando espaço e confirmar o limite superior do teclado. Focar o último campo, verificar sua visibilidade, rolar nas duas direções e retornar pelo cabeçalho. Repetir nos formulários e na autenticação.
2. Em ambiente de teste, cobrir os fluxos autenticados e de cadastro, simular sucesso e falha de envio, acessar Caso Positivo e verificar permissões e anexos descartáveis.
3. Repetir as telas críticas em largura próxima de 320 e fonte ampliada. Conferir gráficos, paginação com várias páginas e contraste das abas. Registrar a versão testada e os resultados por plataforma.
4. Conferir os rodapés de Login e Cadastro no dispositivo e repetir os testes de anexos após a correção funcional.

## Reteste do envio de imagens em 16/12/2026

Após a correção, passaram 12 cenários isolados com respostas simuladas. Foram cobertos cadastro com e sem fotos, limites HTTP 199, 299 e 300, rejeições 403, 413 e 500, falha de rede, resposta sem status, cadastro recusado e identificador ausente ou JSON inválido. Toques simultâneos geraram uma só criação. O reenvio usou o mesmo identificador e somente as fotos sem confirmação. A renderização simulada confirmou as prévias pendentes e o aviso de identificador ausente.

Ainda é preciso testar em dispositivo com API de homologação. Conferir a quantidade de fotos no servidor após perda de conexão, pois uma resposta perdida pode levar ao reenvio de uma foto já salva. As pendências ficam apenas na memória da tela.

## Integração local com Django em 16/12/2026

Testado o código de envio do commit 53ab221 com as rotas reais do Django em localhost, autenticação JWT, usuário fictício, SQLite e mídia temporários. O Node executou o manipulador do formulário e substituiu o transporte nativo do Expo por requisições multipart via HTTP.

O primeiro foco recebeu três tentativas de envio. A segunda omitiu o campo photo de propósito e recebeu HTTP 400. As demais receberam 201. O reenvio incluiu apenas a segunda foto, com o mesmo ID de foco, e recebeu 201. Os três JPEGs gravados eram idênticos aos originais, byte a byte. Um segundo cadastro sem fotos gerou um foco sem anexos.

Faltam validar o transporte nativo em dispositivo e a perda de resposta após gravação no servidor.

## Envio nativo no Android em 16/12/2026

No emulador Android com Expo Go, uma cópia temporária de FocusFormScreen.js do commit 53ab221 usou dados preenchidos, JWT de teste e três JPEGs no cache. O teste exercitou os botões da tela e FileSystem.uploadAsync com o Django local, SQLite e mídia temporários. A seleção pela galeria, a câmera, a autenticação pela tela de login e a navegação de retorno ficaram fora deste teste.

| Cenário | Resultado observado |
|---|---|
| Rejeição antes de gravar | O ambiente de teste alterou o nome do campo multipart da segunda foto. O Django respondeu 201, 400 e 201. A tela informou 2 de 3 e ofereceu reenvio. Só a segunda foto foi reenviada, com resposta 201. O alerta de sucesso apareceu após o reenvio. Um foco e três arquivos idênticos aos originais. |
| Conexão interrompida após gravar | O Django salvou a segunda foto antes de o ambiente de teste interromper a conexão. A tela informou 2 de 3. O reenvio da segunda foto resultou em alerta de sucesso, mas havia um foco e quatro arquivos. A comparação byte a byte confirmou a duplicação da segunda foto. |

**Pendência confirmada.** Para evitar duplicação após perda de resposta, recomenda-se gerar um identificador por anexo no aplicativo, conservá-lo nas tentativas e garantir unicidade por foco e identificador no backend. O reteste deve produzir três arquivos nos dois cenários.

## Correção e reteste de idempotência em 16/12/2026

A duplicação reproduzida acima foi corrigida para clientes que enviam upload_id. O formulário gera um UUID por anexo no início do envio e o mantém nas tentativas seguintes. A API valida a propriedade do foco e bloqueia a linha do foco dentro da transação antes de verificar o UUID e gravar o arquivo. A migração api.0007_focus_upload_id adiciona a coluna opcional e a restrição de unicidade por foco. Foi aplicada no PostgreSQL configurado localmente.

Os dois testes anteriores foram repetidos no Expo Go com o transporte nativo, Django local, SQLite e mídia temporários. Nos dois casos, o botão de reenvio repetiu apenas a segunda foto. Cada execução terminou com um foco, três registros com UUID e três JPEGs fisicamente presentes, idênticos aos originais.

- Rejeição HTTP 400 antes da gravação. O reenvio criou a foto e retornou 201.
- Conexão interrompida após a gravação. O reenvio reconheceu a foto existente e retornou 200.

Os cinco testes de api.test_focus_upload passaram em SQLite. Cobrem repetição, escopo dos identificadores, compatibilidade sem UUID, UUID inválido e propriedade do foco. A concorrência em PostgreSQL não foi exercitada.

Para outros ambientes, aplicar a migração e publicar a API antes de distribuir o aplicativo atualizado. Clientes antigos continuam enviando fotos sem proteção contra repetição. A proteção cobre tentativas do mesmo anexo na tela aberta. Selecionar a mesma foto duas vezes gera dois anexos distintos. Não há remoção retroativa de fotos duplicadas.

## Etapa 10.3 — Autenticação no Android em 16/12/2026

Base d30a877, Expo Go, emulador 1080 × 2400. A 540 dpi, a largura lógica foi de 320 dp. No Cadastro, o Gboard ancorado ocupou o intervalo vertical de 1432 a 2400 px. Nenhum formulário foi enviado.

| Tela | Fonte padrão em 320 dp | Fonte a 130% em 320 dp |
|---|---|---|
| Login | Rodapé e indicação do usuário ou e-mail completos. | A indicação do primeiro campo termina em reticências. Ao rolar até o fim, a pergunta e o link do rodapé ficam cortados nas laterais, com ou sem teclado. Senha e Continue ficaram visíveis ao focar a senha. |
| Cadastro | Rodapé completo. Nome inteiro ao retornar ao topo com teclado aberto. | Rodapé completo. Confirmar senha visível ao receber foco. A rolagem alcançou Cadastrar e Faça login. Ao voltar ao topo com teclado aberto, houve sobreposição parcial do cabeçalho sobre Nome. |
| Recuperar senha | Não repetido neste perfil. | Instruções, campo e ações visíveis sem teclado. O teclado flutuante não permitiu confirmar o comportamento com área inferior reservada. |

Reproduzir no Login rolando até o fim. No Cadastro, focar Confirmar senha, abrir o teclado ancorado, rolar até o fim e voltar ao topo. Retestar após ajustes, incluindo a legibilidade do cabeçalho. Densidade de 420 dpi, escala 1,0 e show_ime_with_hard_keyboard em 0 restaurados. Permanecem pendentes os demais fluxos de teclado, telas autenticadas em largura reduzida, gráficos, paginação, permissões e iOS.

### Reteste dos ajustes de autenticação em 16/12/2026

Após o ajuste de layout, o Expo Go no Android exibiu os seguintes resultados em 320 dp, com fontes a 100% e 130%. O teste usou os campos de senha para abrir o Gboard ancorado e percorreu os formulários sem enviar dados.

- Login. O texto “Usuário ou e-mail” apareceu completo. Ao rolar até o fim, a pergunta e o link ficaram visíveis em duas linhas centralizadas com o teclado aberto e fechado. O link abriu o Cadastro. Na configuração original de 420 dpi com fonte padrão, o rodapé permaneceu em uma linha.
- Cadastro. Com Confirmar senha em foco, a rolagem alcançou Cadastrar e Faça login. Ao retornar até o início da rolagem, o campo Nome ficou inteiro abaixo do cabeçalho nos dois tamanhos de fonte. Parte dos campos pode ficar fora da área visível em posições intermediárias da rolagem.
- Recuperar senha. Cabeçalho, instruções e ações visíveis em 320 dp a 130% sem teclado. O Gboard flutuante no campo de e-mail impediu a verificação com teclado ancorado.

Configurações restauradas e conferidas após os testes. A validação em iOS permanece pendente.

### Formulários internos no Android em 16/12/2026

Base fecdbf3. Expo Go em 320 dp com fontes a 100% e 130%. Uma entrada temporária usou os componentes originais, uma cópia do navegador com menu de testes e um município fictício. Não houve envio de formulários. A passagem de Caso para Caso Positivo após salvar não foi exercitada.

| Tela | Resultado |
|---|---|
| Caso | Data de nascimento formatada como 01/01/2000. Rolagem até Teste positivo e Cadastrar e retorno ao topo. |
| Foco | Descrição preenchida e preservada na rolagem. Galeria, Câmera e Cadastrar visíveis no fim. |
| Caso e Foco | Em 130%, o ícone e o texto do GPS ultrapassaram as laterais do botão e a indicação de rua foi truncada. Em 100%, o texto do GPS chegou à borda direita. Os seletores de município e bairro abreviaram as instruções nas duas escalas. |
| Caso Positivo | Título do cabeçalho truncado nas duas escalas. Telefone recebeu 11 dígitos. O seletor exibiu a instrução e cinco opções. Médico da família permaneceu legível após a seleção. Botão de salvar visível. |

O retorno pelo cabeçalho funcionou nos três formulários. O Gboard usou a barra lateral ou o modo flutuante. Em 100%, o Android registrou o limite inferior do teclado em 2400 e o superior em 2400 nos três campos finais. Repetir com teclado ancorado para validar a rolagem automática. A entrada temporária foi removida e os ajustes originais do emulador foram restaurados.

### Reteste de responsividade dos formulários em 16/12/2026

Expo Go no Android em 320 dp, com uma entrada temporária de navegação e municípios fornecidos localmente. Os componentes de Caso, Foco e Caso Positivo foram abertos com a fonte a 100% e 130%.

- Caso e Foco. O ícone e o texto do GPS ficaram dentro do botão, em uma linha a 100% e duas a 130%. A indicação de município e o texto Nome da rua apareceram completos.
- Bairro. Antes da escolha do município, o seletor desabilitado exibiu um travessão. A 130%, Joinville em Caso exibiu Nome do bairro para digitação manual. Em Foco, Camboriú habilitou o seletor com Selecione e a escolha de Centro apareceu inteira.
- Caso Positivo. O título apareceu por inteiro nas duas escalas.

Não houve captura de GPS nem envio de formulários. TalkBack, nomes longos de bairros, teclado ancorado e iOS não foram validados nesta rodada. A entrada de teste foi removida e os ajustes originais do emulador foram restaurados.

### Etapa 10.3 — Main em 16/12/2026

Base fcc8125. Expo Go em emulador Android com 320 dp e fonte a 100% e 130%. Entrada temporária com os componentes do aplicativo, dados locais e dez notícias fictícias. A validação não cobriu a API real.

| Tela | Resultado |
|---|---|
| Prevenção | Reservatórios permaneceu na mesma linha nos dois perfis, em tamanho pequeno no diagrama. O modal exibiu o título inteiro e foi fechado pelo X a 130% e pelo botão Voltar a 100%. Tratamento foi dividido nas duas escalas. Descarte também foi dividido a 130%. |
| Sintomas | Rolagem pelas duas seções e doze cartões. A 100%, os textos ficaram legíveis. A 130%, articulações ficou com o s isolado e Sangramento foi dividido no meio da palavra. |
| Notícias | A 130%, foram percorridas quatro páginas com setas e números. Ao voltar do detalhe do item 10, a seta anterior levou à página 3. A 100%, o botão 4 abriu a última página. Em ambos os perfis, o número 4 ficou sozinho na segunda linha e continuou acessível. |
| Detalhe da notícia | Nas duas escalas, o título longo abreviado na lista apareceu completo no detalhe. A rolagem chegou ao marcador final do artigo. |

A entrada temporária foi removida. A densidade, a escala de fonte e o ajuste de teclado do emulador foram restaurados. Pendentes as correções das quebras de palavras, o reteste e a validação em iOS.

### Reteste da responsividade de Main em 16/12/2026

Expo Go no Android em 320 dp. Foram usados os componentes do aplicativo com uma entrada temporária de navegação e dez notícias fictícias.

- Prevenção. Descarte, Tratamento e Reservatórios permaneceram inteiros a 100%, 130% e 160%. Reservatórios continua pequeno no diagrama. Conferidos os títulos completos dos modais de Descarte de lixo a 100% e de Tratamento da piscina e Reservatórios a 130%.
- Sintomas. Os 12 cartões foram percorridos em três colunas a 100% e duas a 130%. Articulações e Sangramento ficaram inteiros. A 160%, uma conferência do início da tela confirmou a disposição em uma coluna.
- Notícias. Em 100% e 130%, as duas setas e os quatro números de página couberam em uma linha. O botão 2 exibiu a página iniciada pelo item 4 a 100%. A 130%, o botão 4 mostrou o item 10 e a seta anterior retornou ao item 7.

O teste não abrangeu iOS ou a API real. A entrada temporária foi removida e a configuração do emulador foi restaurada.

### Etapa 10.3 — Abas no Android em 16/12/2026

Base b4a94c9. Expo Go, largura de 320 dp, fontes a 100% e 130%. Uma entrada temporária abriu as abas com respostas locais para estatísticas e perfil. O mapa foi substituído por HTML local. Não houve envio de dados ou alteração de conta.

- Início. A 130%, os filtros de 2026, 2025 e 2024 exibiram respectivamente 50 e 30, 26 e 12, 0 e 0 nos totais de casos e focos. Seis meses ficaram legíveis. Os doze meses se sobrepuseram nas duas escalas. Nas barras de 15, 10 e 5, a escala começou em 5, deixando a menor barra sem altura. O mesmo ocorreu com o valor 2 na série 2, 6 e 4. Com todos os valores em zero, o eixo repetiu 0 e 1.
- Novo. A 100%, os cartões ficaram completos. A 130%, o título de cadastro de foco invadiu a imagem e a descrição ficou cortada. Os dois atalhos abriram os formulários corretos e o retorno pelo cabeçalho funcionou.
- Explorar. Os três banners responderam aos gestos e os indicadores acompanharam a seleção. A 130%, o algarismo ativo ficou cortado na parte inferior. O atalho de Prevenção abriu a tela e permitiu voltar.
- Perfil. O início do e-mail fictício de 24 caracteres ficou oculto nas duas escalas. A 130%, a última letra de Sobrenome ficou isolada. A edição do usuário e o cancelamento restauraram o valor original. O Gboard lateral reservou zero pixels na parte inferior.
- Navegação. As quatro abas responderam. Contraste estimado pelas cores do tema sobre #3AC0ED, com 9,94 para 1 na aba ativa e 3,33 para 1 nas inativas, usando preto a 50% de opacidade.

A entrada de teste foi removida e a configuração do emulador restaurada. Permanecem fora deste teste a API real, o mapa remoto, a gravação de perfil, o teclado ancorado e o iOS.

### Etapa 10.3 — Tabs em 17/12/2026

Base 4d692f7. Expo Go em emulador Android descartável com 720 × 1600 px, 360 dpi, largura lógica de 320 dp e fontes a 100% e 130%. Entrada temporária com as quatro abas, perfil e estatísticas fictícios e HTML local no lugar do mapa externo. O celular conectado não foi utilizado.

| Aba | Resultado |
|---|---|
| Início | Seis meses ficaram legíveis. Com doze, as abreviações se sobrepuseram nas duas escalas. Com barras de 14, 11 e 7, a escala iniciou em 7 e a menor barra ficou praticamente invisível. |
| Novo | A 100%, o primeiro cartão exibiu o texto inteiro. A 130%, o título invadiu a foto e a descrição perdeu o final. O cartão de paciente permaneceu legível após rolar. |
| Explorar | Os três banners e a mudança de indicador funcionaram nas duas escalas. A 130%, os números ficaram apertados nos círculos. A rolagem alcançou Sintomas, Prevenção e Notícias. |
| Perfil | A 100%, os campos do exemplo ficaram legíveis. A 130%, o último e de Sobrenome ficou isolado e o início de teste@example.org ficou oculto. Cancelar a edição de Nome restaurou Ana. |

**Falha funcional reproduzida com respostas locais.** Abrir 2026 com apenas resumo e totais de 123 casos e 57 focos. A tela mostra séries iniciais zeradas. Selecionar 2025 com 84 casos, 32 focos e séries preenchidas. Voltar a 2026. Os totais voltam a 123 e 57, mas os gráficos mantêm as séries de 2025. HomeTab só atualiza cada série se a chave estiver presente. A rota de estatísticas no código local do Django usa MockEstatisticasView, que retorna apenas resumo. Confirmar o contrato antes de alterar a integração. Repetir com séries ausentes, vazias, zeradas e erro de rede.

A navegação entre as quatro abas funcionou. O teste não validou o mapa externo, a API real, gravação de perfil, ações de conta, teclado ancorado ou iOS. A entrada temporária, o Metro e o emulador de teste foram encerrados.

### Pendências de Tabs para o retorno das férias

Em 17/12/2026, as correções dos lotes A e B foram adiadas. Os itens abaixo permanecem abertos. Os cenários de reprodução estão na seção anterior.

**Lote B — Consistência dos dados**

- [ ] Início — Ao trocar o ano, verificar se os totais e os gráficos correspondem ao mesmo período. Distinguir séries ausentes de valores zerados. Conferir o contrato da API e repetir o teste de 2025 para 2026.

**Lote A — Apresentação em 320 dp**

- [ ] Início — Conferir a legibilidade dos 12 meses e a escala das barras com os valores 14, 11 e 7. A barra de valor 7 deve ficar visível.
- [ ] Novo — Conferir se o título e a descrição do cadastro de foco cabem no cartão sem sobrepor a foto nem cortar o texto.
- [ ] Explorar — Conferir se os números dos três indicadores cabem nos círculos durante a troca de banners.
- [ ] Perfil — Conferir se Sobrenome aparece inteiro e se o e-mail de teste pode ser lido desde o início.

Repetir a validação visual no Android com fontes a 100% e 130% e registrar o resultado de cada item.
