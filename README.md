# Lopes Mundi — Plano de 100 Dias

Sistema de apresentação web do plano de 100 dias da área comercial da Lopes Mundi
(15/12/2026 → 24/03/2027), construído sobre as quatro perguntas:

1. **Onde estamos?**
2. **O que temos?**
3. **Para onde vamos?**
4. **O que faremos para chegar lá?**

> ⚠️ **Conteúdo interno publicado por decisão do Alex Thomé em 11/12/2026**
> (“Página pública completa, assumo a exposição”). O pacote contém salários do
> PCCS e estratégia comercial interna.

## Como apresentar

- Abra `index.html` no navegador (ou a URL do GitHub Pages).
- **Passador de slides, setas ← →, PageUp/PageDown, espaço ou clique**:
  avançar e voltar, com zoom entre quadros e blocos (estilo Prezi).
  Shift+clique ou botão direito volta. **O**: mapa geral · **F**: tela cheia ·
  **M**: menu de capítulos · **P**: imprimir / salvar em PDF.
- Logo depois da capa vem o **sumário em nove módulos clicáveis**; cada cartão
  salta para o primeiro slide do módulo. Na sequência do passador, depois do
  sumário abre o mapa geral e, antes de cada bloco principal, o mapa do
  capítulo, seguido do zoom no quadro. No mapa, clicar num quadro vai direto
  a ele. Nada depende de passar o mouse: painéis clicáveis são opcionais e o
  passador nunca fica preso neles.
- Funciona em projetor e celular, sem internet e sem build — HTML/CSS/JS puro.

## Estrutura

```
index.html          apresentação (47 slides: capa, sumário modular, 4 capítulos, fechamento, apêndice)
assets/style.css    identidade visual
assets/app.js       navegação com zoom/mapa (Prezi), capítulos, linha do tempo
docs/               todos os documentos de trabalho (.md)
```

## Documentos em `/docs`

| Arquivo | O que é |
|---|---|
| `documento-macro-lopes-mundi.md` | Documento macro completo (14 seções + checklist (lista) de apresentação + anexo de identidade visual) |
| `estrutura-plano-100d.md` | As 4 perguntas mapeadas: o que temos × o que falta |
| `levantamento-ate-14-12.md` | Informações essenciais até 14/12 e entregáveis por fase |
| `roteiro-sdr-reestruturado.md` | Script (roteiro) do SDR (qualificador) — qualificação: perfil × perfil de compra |
| `roteiro-closer-reestruturado.md` | Script do consultor/closer |
| `plano-cargos-carreira-salarios.md` | PCCS: cargos, carreira, salários, job descriptions (cargos) |
| `planos-carreira-consultor-sdr-lopes.md` | Resumo e premissas dos planos de carreira do consultor e do SDR |
| `planos-carreira/*.pptx` | Planos de carreira editáveis do consultor e do SDR |
| `playbook-objecoes.md` | 45 objeções por momento da jornada |
| `esteira-compra-imovel-exterior.md` | Como compro/pago/escrituro/acesso — Portugal, Itália, EUA |
| `atendimento-whatsapp-icp-fluxo.md` | ICP, fluxo, score (pontuação) e especificação do agente de WhatsApp |
| `analise-playbooks-roteiros.md` | Análise dos playbooks (manuais) e roteiros existentes |
| `funil-ia-processos-implantacao.md` | Funil com IA e ordem de implantação |
| `reuniao-oscar-conti-11-12.md` | Notas e prioridades da reunião de 11/12/2026 |
| `dia-1-checklist.md`, `passo-0-ficha-apropriacao.md` | Checklist do dia 1 e ficha do Passo 0 |
| `whatsapp-agente-icp-roteamento.md` | Rascunho v1 do agente (substituído pelo desenho completo) |

## Como editar

- **Texto dos slides:** edite `index.html` — cada slide é um `<section class="slide">`
  com `data-chapter`. Para adicionar slide, copie um bloco e ajuste o capítulo.
- **Cores/fontes:** variáveis no topo de `assets/style.css`.
- **Linha do tempo:** textos no array `TL` em `assets/app.js`.
- **Cache-busting (obrigatório a cada publicação):** o GitHub Pages e o navegador
  guardam `assets/app.js` e `assets/style.css` em cache; sem trocar a versão, o
  visitante recebe HTML novo com JS/CSS antigos e os cliques param de funcionar
  (aconteceu em 11/12/2026). A cada publicação, atualize o `?v=AAAAMMDD-HHMM`
  nas duas referências em `index.html` (`style.css?v=...` e `app.js?v=...`).

## Identidade visual — pendências de marca

Layout seguindo o Manual de Identidade: vermelho dominante, branco/preto de base,
cores de apoio (amarelo, laranja, verde, celeste, azul) só como acento, logo
“Lopes” forte com “MUNDI” leve em caixa alta, slogan “você busca, a gente encontra”
e destaque com sublinhado manual colorido.

O manual **não traz** códigos oficiais de cor (hex/CMYK/Pantone), arquivos vetoriais
de logo nem a fonte Lopes Sans. Por isso este sistema usa vermelho amostrado próximo
ao da marca, tipografia sans similar (Inter/system) e logo em texto/CSS.
**Pedir à matriz/franquia:** arquivos oficiais de logo (horizontal/vertical, branco e
colorido), códigos de cor e fonte — e então trocar as variáveis em `assets/style.css`.

Contatos/nomes que aparecem nas pranchas do manual (outra configuração) **não** foram
copiados. O correto: Oscar Conti, Lopes Mundi, lopesmundi.com.br.

## Regras de conteúdo

Premissas rotuladas; nenhum número inventado; nenhuma promessa de rentabilidade,
visto ou financiamento; imóvel em Portugal não dá visto; prova da matriz Lopes não é
prova da franquia. Comissões e bonificações entre parênteses — *(definir em reunião)* —
exceto o plano de carreiras do coordenador. Fixos do PCCS definidos por Alex em
11/12/2026.
