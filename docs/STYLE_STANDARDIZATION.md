# VigiAA — Diagnóstico e proposta de padronização visual

Etapa 9 · 15/12/2026 · Base `f91af2d`

**Lotes A, B e C implementados.** As colunas de comparação registram a situação anterior e os valores aplicados. As verificações pendentes estão registradas por lote.

## Lote A — Contraste e estados

O diagnóstico considera as cores declaradas no Theme e os fundos indicados. As razões usam luminância relativa sRGB, com duas casas decimais para exibição. Adotamos 4,5:1 como referência para texto comum conforme o [critério 1.4.3 da WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). A comparação é feita antes de arredondar. As medidas não certificam o aplicativo nem substituem a avaliação de gradientes, transparências e estados de interação.

| Elemento e fundo | Atual | Proposta | Contraste atual → proposto |
|---|---|---|---|
| GPS em Caso e Foco, fundo `#3AC0ED` | `#FFF` | `#000` | 2,11 → 9,94 |
| Texto de exemplo e rodapé do login, fundo branco | `#999` | `#666` | 2,85 → 5,74 |
| Texto de exemplo sobre `#FAFAFA` | `#999` | `#666` | 2,73 → 5,50 |
| Texto de exemplo sobre `#F5F5F5` | `#999` | `#666` | 2,61 → 5,27 |
| Metadados de notícias, fundo branco | `#777` | `#666` | 4,48 → 5,74 |
| Fechar no modal de login, fundo branco | `#888` | `#666` | 3,54 → 5,74 |
| Excluir conta, fundo branco | `#D9534F` | `#B42318` | 3,96 → 6,57 |
| Asterisco obrigatório sobre `#F5F5F5` | `red` | `#B42318` | 3,83 → 6,03 |

### Escopo aprovado

1. Em `global/buttons.js`, usar o texto preto já presente nos botões de envio. Alterar também os dois ícones de localização em CaseFormScreen e FocusFormScreen. Preservar fundo, altura, ações e permissões.
2. Usar `colors.textSecondary` nos 28 atributos `placeholderTextColor` das sete telas de Auth e Forms. Aplicar a mesma cor a termos, separador e convite ao cadastro no rodapé do login, ao botão secundário do modal e aos metadados de notícias. Evitar alteração indiscriminada de `textHint` e `textMuted`, também usados em ícones.
3. Usar a nova cor aprovada `#B42318`. Manter papéis semânticos separados para exclusão e obrigatoriedade. Aplicar a mudança de exclusão ao texto e ao ícone juntos. Evitar trocar `colors.error` globalmente.
4. No login, o erro aparece sobre o gradiente. O vermelho atual tem 1,89:1 sobre o azul e 3,05:1 sobre o verde. O novo vermelho sozinho ainda teria 3,11:1 sobre o azul. Proposta sem alterar a altura do formulário — usar `colors.diagramLine` (`#04183B`, 8,29:1 e 13,38:1 nos extremos) por meio de um nome semântico específico no Theme. Conferir mensagens longas e identificação do erro pelo conteúdo.

## Lote B — Hierarquia, espaçamentos e controles

| Contexto | Diagnóstico | Proposta para avaliação |
|---|---|---|
| Login e formulários | Termos, indicação de obrigatoriedade e legendas de imagem usam tamanho 11. | Experimentar 12 nesses textos. Conferir quebras no rodapé, ações de mídia e teclado aberto. |
| Cadastro e recuperação | Campos têm altura 50 e raio 12, mas margens inferiores de 12 e 15. | Experimentar margem 12 em ambos. Preservar a organização em linhas dos formulários de Caso e Foco. |
| Botões de autenticação | Login usa raio 8 e padding 15. Cadastro e recuperação usam raio 12 e altura 50. | Experimentar raio 12 e altura mínima 50 nos três, mantendo fundo preto e texto branco. Verificar fonte ampliada antes de mudar alturas fixas. |
| Envio e formulários | Botões azuis têm alturas 50 e 55. Rótulos de Caso e Foco ocupam 110 e 100. | Preservar as duas alturas e as larguras específicas até testar em tela estreita. Manter raio 8 e rótulo preto nos botões de envio. |
| Conteúdo das abas | Início e Explorar usam padding 15. Novo usa 20. | Avaliar 15 em Novo. Manter o cálculo do carrossel, que desconta 30 da largura. |
| Cabeçalhos | Login acomoda campos no gradiente. Cadastro e recuperação usam 35% de altura. As abas têm cabeçalho próprio e a pilha usa cabeçalhos nativos. | Manter as estruturas e o gradiente da marca. Verificar área segura e retorno da pilha antes de qualquer mudança de altura. |

### Resultado do lote B

- Termos de uso, aviso de obrigatoriedade e legendas das ações de mídia passaram de 11 para 12. A constante `finePrint` foi mantida sem uso.
- Os sete campos de cadastro e recuperação usam `forms.authInput` com margem inferior 12. Os três botões principais usam `buttons.authPrimary` com raio 12 e altura mínima 50. O login preserva o preenchimento interno. O botão Google e os modais permanecem como estavam.
- A aba Novo usa `layout.tabContent` com preenchimento 15. Preservados os cabeçalhos, a geometria do carrossel, os botões azuis e as larguras dos rótulos dos formulários.
- No emulador Android com escala 1,0, os cartões de Novo passaram de 53 para 39 pixels de margem lateral. O formulário de foco exibiu o aviso e as legendas Galeria e Câmera. O campo de descrição recebeu foco e o teclado abriu. Nenhum dado foi enviado.
- Ainda faltam testes de autenticação, fonte ampliada, tela estreita e rolagem com teclado, incluindo a verificação de que o campo ativo permanece visível.

## Lote C — Telas de maior risco

- **Prevenção e Sintomas.** Os textos usam tamanhos 9 e 10. Simular 11 e 12 em telas pequenas. Conferir as 12 ligações da ilustração e a grade de três colunas. Se houver sobreposição, ajustar o layout antes de ampliar a fonte. Evitar modificar a escala global.
- **Notícias e anexos.** Os controles de página medem 34 × 34 e a remoção de imagem mede 24 × 24. Verificar a área efetiva de toque, inclusive no limite do componente pai. Testar ampliação sem sobrepor ações vizinhas ou aumentar a chance de remoção acidental.
- **Navegação e gráficos.** Conferir abas inativas, legendas, seleção de ano e contraste de elementos sobre imagens no dispositivo. Preservar cálculos de área segura, opacidade e dimensões.

### Resultado do lote C

- Em Prevenção, títulos de uma palavra usam tamanho 10 com ajuste automático em linha única. Frases mantêm tamanho 11, até quatro linhas e escala mínima de 0,82. Na simulação com a fonte do emulador, “Reservatórios” passou de 180 para 167 pixels em uma área de 171. Falta confirmar a renderização após recarregar o aplicativo. O conteúdo pode crescer verticalmente. Preservadas as posições e fórmulas das linhas. Sintomas usa tamanho 12, cartões com altura mínima de 130 e imagem de altura 96. Removido o corte após três linhas.
- A paginação usa controles de 48 × 48 com quebra da sequência de números. O botão de remoção de anexo passou de 24 para 32, com 4 unidades extras de toque por lado e identificação acessível por índice. A área prevista de 40 × 40 fica dentro da miniatura de 80 × 80. Não houve remoção de arquivo durante o teste.
- No emulador a 1080 × 2400 e escala 1,0, foram observados 12 rótulos da ilustração, abertura e retorno de um modal, três colunas de sintomas e acesso à última legenda por rolagem. Notícias exibiu uma página com três controles de 126 × 126 pixels na densidade de 420 dpi. As duas setas estavam sem páginas adjacentes.
- Simulação geométrica em larguras 320, 360, 375, 411, 450 e 768 confirmou 12 caixas sem interseção entre si, as referências das linhas e espaço para três colunas. Não mede a renderização de texto. A tentativa de testar largura 320 e fonte 1,3 foi interrompida por erro de inicialização do Expo Go. Resolução e escala restauradas.
- Início exibiu os dois títulos de gráficos. Seleção de 2025 e retorno a 2026 acionados. Faltam confirmar a atualização dos dados, as legendas internas e o contraste sobre as imagens. O contraste calculado do texto das abas inativas sobre o azul é de aproximadamente 3,32:1 considerando a opacidade atual. Registrar para revisão sem mudar as cores ou a opacidade nesta etapa.
- Pendentes testes com fonte ampliada, múltiplas páginas, anexos de teste, conferência visual das 12 ligações e validação dos demais modais.

## Critérios de aceite por lote

- Comparar antes e depois com os mesmos dados e dimensões. Testar largura estreita e padrão, com fonte normal e ampliada. O emulador encontrado no diagnóstico estava em 1080 × 2400 pixels e escala de fonte 1,0.
- Verificar estados normal, pressionado, carregando, erro e desabilitado quando aplicáveis. Conferir quebras de texto, recortes e contraste sobre o fundo real.
- Em Auth e Forms, validar foco no último campo, teclado, rolagem manual e automática e retorno pelo cabeçalho. Manter `useHeaderHeight()` e `keyboardVerticalOffset` onde já existem.
- Validar o bundle Android e as telas afetadas. Registrar separadamente testes não executados. Usar dados de teste e evitar envio real de formulários ou exclusão de conta.

O lote A foi aplicado em 13 arquivos do aplicativo. As oito combinações testadas atingiram razões entre 5,27:1 e 13,38:1, considerando os extremos do gradiente separadamente. A comparação visual individual permanece pendente.
