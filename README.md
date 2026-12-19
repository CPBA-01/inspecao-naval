# Inspeção Naval · Capitania dos Portos da Bahia

Página do **Sistema de Controle de Inspeções Navais** da Capitania dos Portos da Bahia (CPBA), Marinha do Brasil.

**Endereço da página:** https://cpba-01.github.io/inspecao-naval/

## Para que serve

- **Inspetores** lançam no celular cada Ação de Inspeção Naval: equipe, meios (ciclos do motor e odômetro), abastecimentos, abordagens e infrações. Também registram os dias em que não houve Inspeção Naval.
- **Conferentes** aprovam ou recusam cada ficha e enviam o compilado diário por e-mail.
- **Corretores** corrigem, cancelam ou devolvem fichas, sempre com motivo registrado.
- Só as fichas aprovadas entram no arquivo do dia (PDF e CSV) e nas estatísticas.

O acesso é feito com um código individual. Sem código, a página não mostra nenhum dado.

## Como o sistema está montado

| Parte | Onde fica |
| --- | --- |
| Página (este repositório) | GitHub, conta CPBA-01 |
| Motor (Apps Script), planilha com os dados e cadastros, PDFs e CSVs diários | Google Drive da conta cpsalv01, pasta "Inspeção Naval" |

Este repositório não guarda nenhum dado das fichas, nomes, NIPs, códigos ou e-mails. Tudo isso fica na conta cpsalv01.

## Arquivos

| Arquivo | Função |
| --- | --- |
| `index.html` | A página: formulário do inspetor e aprovação do conferente |
| `config.js` | Endereço do motor. **É o único arquivo que se edita aqui.** Nas atualizações, não substitua |
| `sw.js` | Guarda a página no celular para que ela abra mesmo sem sinal |
| `manifest.json` e `icone-*.png` | Permitem instalar a página como ícone na tela do celular |
| `estatisticas/` | Endereço direto do painel de estatísticas: https://cpba-01.github.io/inspecao-naval/estatisticas/ (pede o código de acesso) |
| `manual/` | Manuais do inspetor, do conferente e do corretor (com figuras de nomes fictícios). Abertos pelo link no pé das telas do sistema ou em `…/inspecao-naval/manual/` |

## Administração

- **Manuais de uso:** [inspetor](manual/inspetor.html) · [conferente](manual/conferente.html) · [corretor](manual/corretor.html) · [painel de estatísticas](manual/estatisticas.html). Endereço para divulgar: https://cpba-01.github.io/inspecao-naval/manual/
- **Perfis do painel** (aba Usuários): acesso total e corretores veem tudo; **Estatísticas = Sim** dá acesso só de consulta ao painel; **Consulta por militar = Sim** libera a consulta de dias em missão (dado pessoal). O painel conta só fichas aprovadas em modo de operação, dos últimos 12 meses.
- **Ficha de treino:** botão na tela de abertura do inspetor; percorre todas as telas e não envia nada. O modo TREINAMENTO da planilha não é mais usado.
- **Entrada:** NIP + código de acesso (6 números). Bloqueio de 15 min após 5 erros no mesmo NIP e de 24 h após 10 erros no dia. Os códigos são gerados pelo menu da planilha.
- **Cadastros** (militares, códigos de acesso, conferentes, destinatários, meios, localidades): abas da planilha "Inspeção Naval – CPBA" e menu **Inspeção Naval**, na conta cpsalv01.
- **Correção de fichas:** pela própria página, com perfil *Corretor* (Chefe do Departamento de Segurança do Tráfego Aquaviário e substituto eventual). Toda correção exige motivo e guarda a versão anterior na aba *Histórico de correções*. Ninguém além do administrador precisa de acesso à planilha.
- **Mínimo de idas por PIN** (aba da planilha, preenchida pelo administrador): número de dias por trimestre ou **Diário** (todos os dias do trimestre, como na BTS). Para mudar um mínimo, **acrescente uma linha nova** com o valor e a data em **Válido a partir de** (de preferência o 1º dia de um trimestre), sem apagar a antiga: cada trimestre é avaliado pelo mínimo em vigor no seu início. Linha com a data em branco vale desde o início.
- **Segurança dos dados:** todas as noites, às 02:00, cópia da planilha (guarda 30 diárias e 12 mensais), exportação do *diário de lançamentos* (cada operação, com quem e quando) e verificação de integridade, na pasta "Backups" do sistema, no Drive da conta cpsalv01. Alertas por e-mail para quem tem **E-mail** preenchido e **Recebe alerta de integridade = Sim** na aba Usuários; o alerta não interrompe o sistema.
- **Restauração** (menu **Inspeção Naval** da planilha): *Verificar integridade agora*; *Simular restauração (não altera nada)*: informe o momento seguro (AAAA-MM-DD HH:MM), até quando reaplicar e os códigos a deixar de fora, e veja o que mudaria; *Restaurar a partir de uma data*: faz antes uma cópia do estado atual e reconstrói as abas de fichas (cadastros só se pedido); *Reprocessar fichas pelo envio original*: regrava fichas a partir do que o aparelho enviou, se uma versão do motor gravou errado. Não edite as abas de dados à mão: a planilha avisa antes.
- **Guias de instalação, uso do GitHub e atualização:** na pasta "Inspeção Naval" do Drive da conta cpsalv01.

## Atualizar a página

1. *Add file* → *Upload files* → arraste os arquivos novos (nunca o `config.js`) → *Commit changes*.
2. Aguarde a bolinha verde na aba *Actions* (de 1 a 3 minutos).
3. Para voltar a uma versão anterior: *Commits* → escolha a data → `<>` → *Code* → *Download ZIP* → envie de novo esses arquivos.
