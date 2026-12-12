# Lopes Mundi — Agente de WhatsApp: ICP, qualificação e roteamento (rascunho v1)

> Desenho adiantado em 11/12/2026 a partir da análise dos playbooks (manuais)/roteiros, para o Alex revisar.
> Não depende das 5 respostas internas para começar; os pontos que dependem estão marcados **[confirmar]**.
> Arquitetura: número da empresa na API (integração) oficial do WhatsApp Business (Meta) + agente de IA + CRM (sistema).
> Nada de automação não oficial (QR em número comum) — risco de banimento do número.

## 1. Papel do agente (e o que ele nunca faz)

- **Faz:** primeiro contato e reativação da base parada, atendimento consultivo inicial,
  qualificação (perfil, objetivo, país/região, orçamento completo, prazo, decisores),
  roteamento para o produto/consultor certo, agendamento de reunião só de quem qualifica,
  confirmação anti-no-show, registro completo no CRM.
- **Não faz:** fechar venda, prometer rentabilidade/valorização/visto/financiamento,
  dar consultoria jurídica ou tributária, inventar preço/condição fora do catálogo aprovado,
  se passar por humano. Dúvida complexa ou sinal de compra → SDR (qualificador) humana assume.
- **Modelo:** IA no volume + SDR humana supervisionando e assumindo atendimento prioritário;
  consultor entra só na reunião (decisão a confirmar com o Oscar).

## 2. ICP — personas e sinais

Personas dos roteiros atuais (permitir principal + secundária; cliente real mistura):

| Persona | Objetivo típico | Perguntas que a distinguem | Roteamento |
|---|---|---|---|
| Investidor | Renda e/ou valorização, saída futura | Horizonte, necessidade de gestão de arrendamento, expectativa renda × valorização | Produto com gestão/liquidez **[confirmar catálogo]** |
| Mudança | Morar fora (agora ou em prazo definido) | Pretende morar? Cidadania/visto/processo em andamento? Prazo da mudança | Região de moradia; intenção migratória registrada cedo, Gioppo & Conti orienta à parte, sem promessa |
| Estudante | Base para estudo (próprio ou de filho) | Cidade/universidade, prazo do curso, quem decide/paga | Produto próximo ao polo **[confirmar]** |
| Patrimônio / plano B | Proteção em euro, diversificação, uso ocasional | Uso próprio × renda até lá, horizonte, sensibilidade a câmbio | Curadoria patrimonial, simulação completa |

**Sinais de qualificação (todos, não só entrada):** objetivo, país/região, tipologia,
pronto × planta, **orçamento completo** (entrada + custos de compra + fluxo mensal na obra +
valor já em euro ou ainda em real), prazo e condição prévia (ex.: vender imóvel no Brasil),
decisores, intenção migratória, situação fiscal/origem dos recursos em nível de triagem.

**Desqualifica / nutre (não agenda):** sem orçamento compatível com o catálogo, sem prazo,
decisor ausente e inacessível, objetivo que o produto não atende (ex.: visto via imóvel).
Quem não qualifica sai com próximo passo claro (conteúdo, retorno em data combinada) — nunca com reunião vazia.

## 3. Fluxo da conversa

1. **Abertura de reativação** (base parada): identificação, origem do contato
   ("você pediu informações em [mês/ano]"), reconhecimento da demora, pergunta de
   continuidade e saída fácil (opt-out). Texto-base já redigido na análise dos roteiros.
   Lead (contato) novo: primeiro toque em até 5 min em horário comercial; IA cobre fora de horário.
2. **Qualificação consultiva** — uma pergunta por vez, na ordem: motivação → objetivo →
   país/região → perfil do imóvel → orçamento completo → prazo/condição → decisores →
   intenção migratória. Nunca perguntar o que o lead já informou.
3. **Roteamento:** persona + país/região + faixa → produto(s) do catálogo aprovado
   **[confirmar: países, regiões e faixas vigentes]** e consultor dono **[confirmar: quem recebe]**.
   O agente apresenta no máximo a direção (não despeja catálogo); a pré-curadoria de
   2–3 opções com trade-offs é do consultor, na reunião.
4. **Agendamento:** só qualificado. Duas opções de horário, invite (convite) padronizado com link
   do card do CRM, briefing (resumo) único (persona, objetivo, orçamento, prazo, decisores,
   objeções já levantadas, nas palavras do cliente).
5. **Anti-no-show:** confirmação na véspera/manhã conforme horário, link 30 min antes,
   reagendamento fácil. No-show (falta) → cadência de recuperação curta, sem culpa/urgência artificial.
6. **Handoff (passagem) e registro:** resumo da conversa no CRM, estágio atualizado, próxima ação
   com data, motivo de perda padronizado quando houver. Sem planilha paralela.

## 4. Cadência e compliance (conformidade)

- Máximo de 5 toques em 10 dias para leads (contatos) não qualificados (1 ligação + WhatsApp por dia de cadência,
  horários variados) — não a cadência atual de 3 ligações + WhatsApp por 5 dias.
- Opt-out explícito na 1ª e na última mensagem; lista de supressão central no CRM,
  respeitada por IA, SDR e consultores.
- Reativação só com base legal/consentimento registrado por lead **[confirmar: origem e consentimento da base]**.
- Templates (modelos) de mensagem aprovados na Meta para contato fora da janela de 24h.
- Nenhum script (roteiro) entra em uso com placeholder: cada número (preço, entrada, condição)
  tem dono e data de validade.

## 5. Objeções: agente acolhe, consultor trata

O agente responde com 1 frase de ponte, registra e agenda — não rebate.
Precisam de resposta-ponte aprovada, incluindo as que hoje faltam:
"quem paga a comissão de vocês?", "por que não compro direto?", "me manda o material
que eu vejo", impostos no Brasil, liquidez na saída, câmbio, visto (disclaimer correto:
imóvel não dá direito automático).

## 6. Piloto antes de escalar

1. **Lote piloto pequeno** da base (segmento mais recente/com consentimento claro),
   com revisão humana de 100% das conversas na primeira semana.
2. **Métricas do piloto:** % resposta, % qualificado, reuniões agendadas, show-up (comparecimento),
   tempo até 1ª resposta, opt-outs/bloqueios, qualidade do briefing (avaliação do consultor).
3. Só escala o volume quando show-up e qualidade do briefing estiverem no nível
   combinado — volume com reunião ruim queima a agenda dos 2 consultores.

## 7. O que falta confirmar (as 5 perguntas ao Alex)

1. Base e número: Lopes Mundi ou Gioppo & Conti? Número já é WhatsApp Business oficial/API?
2. Tamanho da base, origem dos leads e consentimento para contato.
3. CRM é o HubSpot mesmo? A base está lá dentro?
4. Quem recebe as reuniões (2 consultores + Alex?) e onde vivem as agendas?
5. Catálogo atual para rotear: países, regiões e faixas de preço vigentes.

Com essas respostas, este rascunho vira: templates para aprovação na Meta, árvore de
qualificação final, tabela de roteamento produto × consultor e plano do lote piloto.
