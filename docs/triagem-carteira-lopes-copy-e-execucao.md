# Triagem da carteira Lopes Mundi — copy e execução

**Status:** preparado para aprovação. **Nenhuma mensagem enviada.**  
**Objetivo:** identificar quem ainda tem interesse real em imóvel no exterior, quem deve ficar em acompanhamento e quem deve sair da carteira ativa. O CRM termina enxuto, com oportunidades reais, próximo passo e data — não com uma lista maior de contatos sem resposta.

## Regra de canal e consentimento

A aprovação da triagem não autoriza disparo indiscriminado. Antes do primeiro lote:

1. Separar a carteira Lopes Mundi da base Gioppo & Conti. Esta triagem é só da carteira Lopes.
2. Confirmar, por contato, origem do cadastro, canal autorizado e existência de opt-out anterior.
3. Suprimir quem já pediu remoção, está em atendimento ativo, já tem reunião marcada ou já comprou.
4. WhatsApp somente pela API oficial, com template aprovado pela Meta. Sem API oficial, não fazer disparo em massa pelo número comum.
5. E-mail somente para quem tiver endereço válido e base de contato registrada, com identificação da Lopes Mundi e link de descadastro funcional.
6. Quem responder “SAIR”, clicar em descadastrar ou pedir remoção entra imediatamente na lista de supressão de todos os canais. Não recebe confirmação promocional nem novo toque.
7. Silêncio não é interesse nem recusa definitiva: segue a cadência limitada abaixo e, ao final, sai da carteira ativa como “sem resposta após triagem”.

## Copy principal — WhatsApp

Template para aprovação na Meta, com variáveis de nome e contexto quando existirem no HubSpot. Se não houver contexto confiável, usar a versão sem país/empreendimento; nunca inventar o interesse anterior.

> Olá, {{nome}}. Aqui é da Lopes Mundi. Você demonstrou interesse em imóveis no exterior{{contexto}} e estamos atualizando nossa carteira para falar somente com quem ainda quer receber oportunidades.
>
> Para não ocupar seu tempo: hoje, qual opção combina com você?
>
> **1** — Quero avaliar agora  
> **2** — Tenho interesse, mas para depois  
> **3** — Não tenho mais interesse
>
> Responda com o número. Se preferir não receber mais mensagens, responda **SAIR**.

### Variantes de contexto

- País conhecido: `, com interesse em Portugal` / `, com interesse na Itália` / `, com interesse nos Estados Unidos`.
- Empreendimento conhecido: `, sobre o {{empreendimento}}`.
- Sem contexto confiável: retirar `{{contexto}}` por completo.

### Respostas automáticas por escolha

**1 — Quero avaliar agora**

> Perfeito. Para direcionar você ao consultor certo, qual país está no seu radar hoje: Portugal, Itália, Estados Unidos ou ainda está comparando?

Depois da resposta, perguntar objetivo e prazo. Só oferecer reunião quando houver país/objetivo e prazo minimamente definidos; registrar próximo passo e data no HubSpot.

**2 — Interesse para depois**

> Entendido. Em qual horizonte faz sentido retomarmos: até 3 meses, de 3 a 6 meses ou depois de 6 meses?

Registrar data de retomada conforme a resposta. Sem nova campanha antes dessa data, salvo pedido do contato.

**3 — Não tenho mais interesse**

> Obrigado por responder. Vou encerrar seu cadastro na carteira ativa e você não receberá novas abordagens sobre imóveis no exterior.

Marcar como perdido/desqualificado com motivo “sem interesse atual” e suprimir de novas campanhas de reativação.

**SAIR / remover / parar**

> Entendido. Seu contato foi removido das nossas abordagens.

Aplicar supressão imediata em WhatsApp, e-mail e ligações comerciais.

## Copy principal — e-mail

**Assunto A:** Ainda faz sentido falarmos de imóvel no exterior?  
**Assunto B:** {{nome}}, atualizamos sua preferência na Lopes Mundi  
**Pré-cabeçalho:** Uma resposta rápida evita mensagens fora do seu momento.

> Olá, {{nome}}.
>
> Você demonstrou interesse em imóveis no exterior{{contexto}} e estamos atualizando a carteira da Lopes Mundi para falar somente com quem ainda quer receber oportunidades.
>
> Qual opção combina com você hoje?
>
> **[Quero avaliar agora]**  
> **[Tenho interesse, mas para depois]**  
> **[Não tenho mais interesse]**
>
> Se nenhuma opção fizer sentido, você pode [descadastrar seu e-mail] e não receber novas mensagens.
>
> Lopes Mundi  
> Imóveis no exterior para brasileiros

Cada botão deve registrar a escolha no HubSpot e abrir uma página simples de confirmação. “Quero avaliar agora” pede país, objetivo e prazo; “para depois” pede horizonte de retomada; “não tenho mais interesse” encerra sem formulário adicional.

## Lembrete único para quem não respondeu

Enviar no máximo um lembrete por canal, 3 dias úteis depois, apenas para quem não respondeu, não descadastrou e não entrou em atendimento.

**WhatsApp**

> {{nome}}, só confirmando para não insistirmos fora do seu momento: você quer avaliar imóvel no exterior agora, prefere deixar para depois ou não tem mais interesse? Responda **1**, **2** ou **3**. Para sair, responda **SAIR**.

**E-mail**

**Assunto:** Prefere agora, depois ou encerrar?

> {{nome}}, estamos fechando a atualização da carteira da Lopes Mundi. Se imóvel no exterior ainda estiver nos seus planos, responda **agora** ou **depois**. Se não estiver, responda **encerrar** — ou use o link de descadastro abaixo. Sem resposta, retiraremos seu contato da carteira ativa ao fim desta triagem.

## Critérios de classificação no HubSpot

| Resultado | Critério | Destino no CRM | Próximo passo |
|---|---|---|---|
| Oportunidade ativa | Respondeu 1 e informou país/objetivo ou prazo | Aberto, em qualificação | SDR qualifica e oferece reunião; próxima ação e data obrigatórias |
| Interesse futuro | Respondeu 2 e informou horizonte | Aberto, acompanhamento datado | Retomar somente na data escolhida |
| Interesse sem detalhe | Respondeu 1 ou 2, mas não completou as perguntas | Aberto, aguardando qualificação | Um toque de esclarecimento em até 2 dias úteis; depois, acompanhamento datado |
| Sem interesse | Respondeu 3 ou “encerrar” | Perdido/desqualificado | Motivo padronizado e supressão de reativação |
| Opt-out | SAIR, descadastro ou pedido de remoção | Suprimido | Bloquear todos os canais comerciais imediatamente |
| Contato inválido | Número/e-mail inexistente ou de terceiro | Inválido | Retirar da carteira ativa; corrigir somente se houver fonte confiável |
| Sem resposta | Não respondeu à mensagem e ao lembrete | Arquivado da carteira ativa | Motivo “sem resposta após triagem”; sem novo disparo nesta campanha |
| Já atendido/comprou | Atendimento ativo, reunião marcada ou compra identificada | Fora da triagem | Manter com o responsável atual; não duplicar abordagem |

“Oportunidade real” não é quem apenas abriu a mensagem. É quem confirmou interesse e forneceu informação suficiente para um próximo passo datado. Abertura/clique sem resposta serve como sinal de canal, não como qualificação.

## Lote piloto

- **Tamanho:** 50 contatos Lopes Mundi com canal e origem confirmados.
- **Composição:** amostra dos abertos e dos perdidos, sem misturar Gioppo & Conti; excluir atendimento ativo, reunião marcada, opt-out e contato inválido conhecido.
- **Canal:** WhatsApp oficial ou e-mail, conforme o canal autorizado de cada contato. Não enviar os dois no mesmo dia.
- **Janela:** dia útil, horário comercial, com equipe disponível para responder no mesmo dia.
- **Leitura do piloto:** entrega, resposta, distribuição 1/2/3, opt-out, inválidos, reclamações e reuniões geradas.
- **Critério para ampliar:** opt-out e reclamações sob controle, respostas tratadas sem fila represada e classificação registrada no HubSpot. Se opt-out/reclamação passar de 2% do piloto, pausar, revisar origem, segmentação e copy antes de ampliar.
- **Ampliação:** lotes seguintes dimensionados pela capacidade real de atendimento e agenda, não pelo tamanho bruto da base.

## Plano de execução

1. **Preparar:** exportar a carteira Lopes, deduplicar, validar canal, aplicar supressões e separar abertos/perdidos.
2. **Aprovar:** validar copy, template de WhatsApp, remetente de e-mail, página de confirmação e campos do HubSpot.
3. **Pilotar:** enviar para 50 contatos e tratar todas as respostas no mesmo dia útil.
4. **Medir:** fechar o piloto com taxas de entrega, resposta, interesse agora/depois, sem interesse, opt-out e inválidos.
5. **Ampliar:** repetir em lotes compatíveis com a agenda; um lembrete único para não respondentes.
6. **Enxugar:** ao fim da cadência, manter na carteira ativa somente oportunidade ativa e interesse futuro datado. Sem interesse, inválido, opt-out e sem resposta saem da carteira ativa com motivo registrado.
7. **Reportar:** apresentar antes/depois da carteira, oportunidades reais geradas, reuniões marcadas e motivos de saída. Não reportar “disparos enviados” como resultado comercial.

## Campos mínimos no HubSpot

- Origem e data do cadastro
- Canal autorizado e status de opt-out
- Resultado da triagem: agora / depois / sem interesse / inválido / sem resposta
- País de interesse, objetivo e prazo, quando informados
- Responsável atual
- Próxima ação e data
- Motivo de perda/saída padronizado
- Data e lote da triagem
