#!/usr/bin/env python3
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

OUT = Path(__file__).parent
INK = RGBColor(0x1D,0x1D,0x1F); RED = RGBColor(0xD9,0x1F,0x26); DARKRED=RGBColor(0x9E,0x12,0x18)
WHITE=RGBColor(0xFF,0xFF,0xFF); PAPER=RGBColor(0xFA,0xF7,0xF4); ROSE=RGBColor(0xFD,0xF0,0xEF)
SAND=RGBColor(0xFA,0xF3,0xE3); SLATE=RGBColor(0xED,0xF2,0xF8); GRAY=RGBColor(0x5C,0x5C,0x60); LINE=RGBColor(0xDD,0xD8,0xD2)
SERIF='Georgia'; SANS='Calibri'

def blank(prs):
    s=prs.slides.add_slide(prs.slide_layouts[6]); bg=s.background.fill; bg.solid(); bg.fore_color.rgb=WHITE; return s

def shape(s,x,y,w,h,fill=None,line=None,radius=True):
    sh=s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE if radius else MSO_SHAPE.RECTANGLE,Inches(x),Inches(y),Inches(w),Inches(h))
    sh.shadow.inherit=False
    if fill: sh.fill.solid(); sh.fill.fore_color.rgb=fill
    else: sh.fill.background()
    if line: sh.line.color.rgb=line; sh.line.width=Pt(1)
    else: sh.line.fill.background()
    if radius:
        try: sh.adjustments[0]=0.06
        except Exception: pass
    return sh

def text(s,x,y,w,h,txt,size=18,bold=False,color=INK,font=SANS,align=PP_ALIGN.LEFT,italic=False,leading=1.05):
    tx=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h)); tf=tx.text_frame; tf.word_wrap=True
    lines=txt.split('\n')
    for i,line in enumerate(lines):
        p=tf.paragraphs[0] if i==0 else tf.add_paragraph(); p.text=line; p.alignment=align; p.line_spacing=leading
        for r in p.runs: r.font.name=font; r.font.size=Pt(size); r.font.bold=bold; r.font.italic=italic; r.font.color.rgb=color
    return tx

def header(s,kicker,title,sub=None,n=None):
    shape(s,0,0,0.16,7.5,RED,radius=False)
    text(s,.62,.38,11.8,.32,kicker,12,True,RED)
    text(s,.58,.72,12.1,.72,title,34,True,INK,SERIF)
    if sub: text(s,.62,1.42,12.0,.55,sub,15,False,GRAY,italic=True,leading=1.12)
    text(s,.62,7.08,7,.25,'LOPES MUNDI  •  PLANO DE CARREIRA',9,True,GRAY)
    if n: text(s,12.45,7.08,.4,.25,str(n),9,True,GRAY,align=PP_ALIGN.RIGHT)

def cover(prs,kicker,title,sub):
    s=blank(prs); shape(s,0,0,13.333,7.5,INK,radius=False); shape(s,0,6.95,13.333,.55,RED,radius=False)
    text(s,.72,1.05,8,.4,kicker,14,True,RGBColor(0xFF,0xC7,0xC9))
    text(s,.68,1.62,11.8,2.5,title,48,True,WHITE,SERIF,leading=1.02)
    text(s,.72,4.75,10.8,.9,sub,19,False,WHITE,leading=1.25)
    text(s,.72,6.15,8,.35,'♥ Lopes  MUNDI',18,True,WHITE)
    return s

def table(s,x,y,w,rows,colw,rowh=.52,fs=13,header_fill=INK):
    shp=s.shapes.add_table(len(rows),len(rows[0]),Inches(x),Inches(y),Inches(w),Inches(rowh*len(rows)))
    t=shp.table
    for i,cw in enumerate(colw): t.columns[i].width=Inches(cw)
    for r,row in enumerate(rows):
        t.rows[r].height=Inches(rowh)
        for c,val in enumerate(row):
            cell=t.cell(r,c); cell.text=str(val); cell.vertical_anchor=MSO_ANCHOR.MIDDLE
            cell.margin_left=Inches(.08); cell.margin_right=Inches(.08); cell.margin_top=Inches(.03); cell.margin_bottom=Inches(.03)
            cell.fill.solid(); cell.fill.fore_color.rgb=header_fill if r==0 else (ROSE if r%2==0 else WHITE)
            for p in cell.text_frame.paragraphs:
                p.alignment=PP_ALIGN.CENTER if c>0 else PP_ALIGN.LEFT; p.line_spacing=1.0
                for run in p.runs:
                    run.font.name=SANS; run.font.size=Pt(fs); run.font.bold=(r==0 or c==0); run.font.color.rgb=WHITE if r==0 else INK
    return shp

def cards(s,items,y=2.25,h=2.45):
    w=12.1/len(items)-.18
    for i,(num,title,body) in enumerate(items):
        x=.62+i*(w+.18); shape(s,x,y,w,h,PAPER,LINE)
        text(s,x+.22,y+.2,w-.44,.45,num,22,True,RED,SERIF)
        text(s,x+.22,y+.75,w-.44,.55,title,17,True,INK,SERIF,leading=1.05)
        text(s,x+.22,y+1.35,w-.44,h-1.5,body,13.5,False,GRAY,leading=1.18)

def note(s,txt,y=6.25,fill=SAND):
    shape(s,.62,y,12.1,.62,fill); text(s,.9,y+.13,11.55,.42,txt,13.5,False,INK,leading=1.12)

def consultor():
    prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5)
    cover(prs,'MENTALIDADE DO CONSULTOR','O consultor conduz\na decisão até o fechamento','Reunião qualificada, curadoria com custo total claro e acompanhamento da esteira — sem promessa de rentabilidade, visto ou financiamento.')
    s=blank(prs); header(s,'DIÁRIO DE BORDO','Capacidade com qualidade','A agenda protege reunião, proposta, acompanhamento e CRM. Volume sem preparo não vira venda internacional.',2)
    rows=[['Horário','Rotina'],['9h','Retornos, negociações prioritárias e confirmação de agenda'],['9h45','Daily comercial'],['10h–12h','Reuniões e propostas'],['14h','Acompanhamento de propostas e documentos'],['15h–17h','Reuniões e propostas'],['18h','CRM, próximos passos e esteira']]
    table(s,.62,2.15,7.0,rows,[1.45,5.55],.58,14)
    for i,(v,l) in enumerate([('2','consultores na estrutura inicial'),('10–12','reuniões realizadas/mês · Pleno'),('40%','reunião → proposta · Pleno'),('30%','proposta → fechamento · Pleno')]):
        x=8.0+(i%2)*2.42; y=2.15+(i//2)*1.55; shape(s,x,y,2.25,1.32,INK); text(s,x+.2,y+.14,1.85,.5,v,28,True,WHITE,SERIF); text(s,x+.2,y+.72,1.85,.45,l,11.5,False,WHITE,leading=1.05)
    note(s,'Capacidade de referência: 24 reuniões realizadas/mês para a equipe de 2 consultores Pleno.',6.15)
    s=blank(prs); header(s,'SENIORIDADE','Plano de carreira do consultor','Ticket de planejamento: € 110 mil por venda. A régua principal é venda por ciclo; VGV é consequência do mix Portugal–Itália.',3)
    rows=[['Nível','Reuniões/mês','Comparec.','Reunião → proposta','Proposta → fecha','Vendas/ciclo','VGV/ciclo','Fixo PJ'],
    ['Júnior','6–8','≥ 65%','≥ 35%','≥ 25%','2','€ 220 mil','R$ 3.500'],
    ['Pleno','10–12','≥ 70%','≥ 40%','≥ 30%','4','€ 440 mil','R$ 4.000'],
    ['Sênior','16–20','≥ 75%','≥ 45%','≥ 35%','8','€ 880 mil','R$ 5.000']]
    table(s,.62,2.25,12.1,rows,[1.35,1.55,1.75,1.85,1.7,1.35,1.35,1.2],.72,14)
    note(s,'Comissão: percentual da comissão líquida da casa (split), por nível — (definir em reunião). Ciclo de avaliação: 4 meses.',5.75)
    s=blank(prs); header(s,'EVOLUÇÃO','Critérios para subir de nível','Resultado e qualidade caminham juntos. Uma venda isolada não promove.',4)
    cards(s,[('1','Rampagem','Primeiros 90 dias: atividade integral desde o mês 1 e meta de resultado proporcional de 30% / 60% / 100%.'),
             ('2','Júnior → Pleno','1 ciclo completo, 2 vendas, critérios de qualidade em 3 dos 4 meses e pipeline ≥ 3× a meta seguinte.'),
             ('3','Pleno → Sênior','4 vendas/ciclo em 2 ciclos consecutivos, qualidade consistente, mentoria e domínio da esteira.'),
             ('4','Permanência','70–99% mantém o nível com plano de ação. Abaixo de 70% em 2 ciclos: rebaixamento.')],2.25,3.0)
    note(s,'Aceleração: ciclo acima de 120% da meta pode elevar o split do ciclo — (percentual a definir em reunião).',5.65)
    s=blank(prs); header(s,'METAS','Metas dos primeiros 100 dias','Estrutura inicial com 2 consultores. D30 forma pipeline; D60 e D100 medem venda contratada planejada.',5)
    rows=[['Marco','Equipe (2 consultores)','Por consultor','VGV planejado'],
    ['D30 · 15/01/2027','Pipeline qualificado','€ 165 mil em pipeline','€ 330 mil em pipeline'],
    ['D60 · fev/2027','2 vendas','1 venda','€ 220 mil contratado'],
    ['D61–D100','+ 3 vendas','1,5 venda em média','€ 330 mil contratado'],
    ['D100 · 24/03/2027','5 vendas acumuladas','2,5 vendas em média','€ 550 mil contratado']]
    table(s,.62,2.2,12.1,rows,[2.5,3.6,3.0,3.0],.68,15)
    note(s,'Ritmo de saída no D100: 2 a 3 vendas/mês da equipe. VGV contratado não é comissão nem receita da casa.',6.0)
    s=blank(prs); header(s,'REMUNERAÇÃO','Potencial de ganho — cenário de estudo','Cenário entre parênteses: ticket de € 110 mil ≈ R$ 681 mil, comissão da casa de 4% e splits de estudo. Valores a definir em reunião.',6)
    rows=[['Nível','Fixo PJ','(Split de estudo)','(Comissão/venda)','Ritmo do nível','(Total mensal médio)'],
    ['Júnior','R$ 3.500','(25%)','(R$ 6.811)','0,5 venda/mês','(R$ 6.906)'],
    ['Pleno','R$ 4.000','(30%)','(R$ 8.173)','1 venda/mês','(R$ 12.173)'],
    ['Sênior','R$ 5.000','(40%)','(R$ 10.898)','2 vendas/mês','(R$ 26.795)']]
    table(s,.62,2.3,12.1,rows,[1.6,1.6,2.1,2.3,2.1,2.4],.72,14)
    note(s,'Comissão paga quando a casa recebe, proporcional ao recebido; distrato com devolução gera estorno proporcional.',5.85)
    s=blank(prs); header(s,'RECONHECIMENTO DA VENDA','Do aceite à comissão recebida','A meta comercial e a remuneração usam marcos diferentes para não confundir contrato com caixa.',7)
    cards(s,[('1','Proposta aceita','Imóvel, preço, custos, condições e próximos passos registrados no CRM.'),
             ('2','Venda contratada','Compromisso assinado — CPCV em Portugal ou compromesso na Itália — com sinal/caparra conforme o país.'),
             ('3','Venda efetivada','Escritura/rogito concluído e comissão da casa recebida. É o marco da remuneração variável.')],2.25,2.8)
    note(s,'Meta D60/D100: venda contratada planejada. Comissão do consultor: somente sobre comissão efetivamente recebida pela casa.',5.45)
    s=blank(prs); header(s,'GOVERNANÇA','Painel do consultor','Leitura semanal para corrigir rota; julgamento de nível no ciclo de 4 meses.',8)
    rows=[['Indicador','Júnior','Pleno','Sênior'],['Reuniões realizadas/mês','6–8','10–12','16–20'],['Comparec.','≥ 65%','≥ 70%','≥ 75%'],['Reunião → proposta','≥ 35%','≥ 40%','≥ 45%'],['Proposta → fechamento','≥ 25%','≥ 30%','≥ 35%'],['Vendas/ciclo','2','4','8'],['CRM atualizado','≥ 95%','≥ 95%','≥ 95%'],['Pipeline ativo','≥ 3× meta','≥ 3× meta','≥ 3× meta']]
    table(s,.62,2.05,12.1,rows,[5.2,2.3,2.3,2.3],.52,14)
    note(s,'Critérios qualitativos: aderência ao processo, qualidade do forecast, postura comercial e desenvolvimento técnico.',6.35)
    prs.save(OUT/'Plano-de-Carreira-Consultor-Lopes-Mundi.pptx')

def sdr():
    prs=Presentation(); prs.slide_width=Inches(13.333); prs.slide_height=Inches(7.5)
    cover(prs,'MENTALIDADE DO SDR','O SDR transforma\nconversa em reunião qualificada','Supervisiona a IA, protege a qualidade da qualificação e entrega ao consultor uma reunião com contexto — não apenas um horário na agenda.')
    s=blank(prs); header(s,'DIÁRIO DE BORDO','Capacidade com qualidade','A IA executa o volume. O SDR supervisiona, assume exceções e garante comparecimento e registro.',2)
    rows=[['Horário','Rotina'],['9h','Fila da IA, conversas prioritárias e confirmações'],['9h45','Daily comercial'],['10h–12h','Qualificação e agendamento'],['14h','Retornos e recuperação de não comparecimento'],['15h–17h','Qualificação, agendamento e exceções'],['18h','CRM, QA das conversas e próximos passos']]
    table(s,.62,2.15,7.0,rows,[1.45,5.55],.58,14)
    for i,(v,l) in enumerate([('24','reuniões realizadas/mês · Pleno'),('70%','comparecimento · Pleno'),('80%','qualidade aceita · Pleno'),('2','consultores atendidos')]):
        x=8.0+(i%2)*2.42; y=2.15+(i//2)*1.55; shape(s,x,y,2.25,1.32,INK); text(s,x+.2,y+.14,1.85,.5,v,28,True,WHITE,SERIF); text(s,x+.2,y+.72,1.85,.45,l,11.5,False,WHITE,leading=1.05)
    note(s,'SDR Pleno é o nível de referência da estrutura inicial: 24 reuniões/mês atendem 2 consultores Pleno.',6.15)
    s=blank(prs); header(s,'SENIORIDADE','Plano de carreira do SDR','Senioridade é qualidade e previsibilidade da reunião entregue — não volume de mensagens.',3)
    rows=[['Nível','Reuniões/mês','Comparec.','Qualidade aceita','Lead → reunião','Fixo PJ','Bônus por fechamento'],
    ['Júnior','16','≥ 65%','≥ 75%','≥ 8%','R$ 2.500','(2% da comissão bruta)'],
    ['Pleno','24','≥ 70%','≥ 80%','≥ 10%','R$ 3.000','(3% da comissão bruta)'],
    ['Sênior','32','≥ 75%','≥ 85%','≥ 12%','R$ 3.500','(4% da comissão bruta)']]
    table(s,.62,2.25,12.1,rows,[1.35,1.55,1.75,1.75,1.55,1.35,2.8],.72,13.5)
    note(s,'Percentuais do bônus entre parênteses — (definir em reunião). Bônus atrelado somente ao fechamento.',5.75)
    s=blank(prs); header(s,'EVOLUÇÃO','Critérios para subir de nível','A evolução mede o que o SDR controla: reunião realizada, comparecimento, qualidade e processo.',4)
    cards(s,[('1','Uso do CRM','Etapa, qualificação, próximo passo e motivo de perda registrados com disciplina.'),
             ('2','Júnior → Pleno','1 ciclo completo com 16 reuniões/mês, comparecimento ≥ 65% e qualidade ≥ 75% em 3 dos 4 meses.'),
             ('3','Pleno → Sênior','24 reuniões/mês em 2 ciclos, qualidade ≥ 80%, QA da IA ≥ 95% e melhoria de roteiro implantada.'),
             ('4','Permanência','70–99% mantém o nível. Abaixo de 70% em 2 ciclos: rebaixamento.')],2.25,3.0)
    note(s,'O bônus de fechamento remunera a venda; não é critério isolado de promoção.',5.65)
    s=blank(prs); header(s,'METAS','Metas dos primeiros 100 dias','O SDR sustenta a agenda dos 2 consultores e a formação do pipeline qualificado.',5)
    rows=[['Marco','Entrega do SDR','Equipe','Leitura'],
    ['D30 · 15/01/2027','Operação IA + SDR rodando','Pipeline de € 330 mil','Qualificação e agenda estáveis'],
    ['D60 · fev/2027','24 reuniões realizadas/mês','2 vendas','1 venda por consultor'],
    ['D61–D100','24 reuniões realizadas/mês','+ 3 vendas','Ritmo de saída consistente'],
    ['D100 · 24/03/2027','Agenda previsível','5 vendas acumuladas','€ 550 mil de VGV planejado']]
    table(s,.62,2.2,12.1,rows,[2.4,3.7,2.7,3.3],.68,14.5)
    note(s,'Ticket de planejamento: € 110 mil por venda. A meta do SDR é reunião qualificada realizada; venda é resultado da equipe.',6.0)
    s=blank(prs); header(s,'REMUNERAÇÃO','Potencial de ganho — cenário de estudo','Cenário entre parênteses: 2 vendas/mês da equipe, ticket de € 110 mil ≈ R$ 681 mil e comissão da casa de 4%.',6)
    rows=[['Nível','Fixo PJ','(Bônus/venda)','(Bônus em 2 vendas)','(Total no mês)'],
    ['Júnior','R$ 2.500','(R$ 545)','(R$ 1.090)','(R$ 3.590)'],
    ['Pleno','R$ 3.000','(R$ 817)','(R$ 1.635)','(R$ 4.635)'],
    ['Sênior','R$ 3.500','(R$ 1.090)','(R$ 2.180)','(R$ 5.680)']]
    table(s,.62,2.3,12.1,rows,[2.2,2.2,2.5,2.6,2.6],.72,15)
    note(s,'Bonificação não habitual por venda originada, paga quando a casa recebe a comissão. Percentuais a definir em reunião.',5.85)
    s=blank(prs); header(s,'ATRIBUIÇÃO','Quando o bônus é devido','Origem e qualificação registradas no HubSpot protegem SDR, consultor e casa.',7)
    cards(s,[('1','Lead trabalhado','Conversa conduzida pelo funil IA + SDR, com perfil e perfil de compra registrados.'),
             ('2','Reunião realizada','Reunião qualificada executada com o consultor e aceita quanto à qualidade.'),
             ('3','Venda originada','Fechamento em até 12 meses da reunião realizada, com origem preservada no CRM.')],2.25,2.8)
    note(s,'Lead de carteira própria do consultor não gera bônus do SDR. Distrato com devolução gera estorno proporcional.',5.45)
    s=blank(prs); header(s,'GOVERNANÇA','Painel do SDR','Leitura semanal para corrigir rota; julgamento de nível no ciclo de 4 meses.',8)
    rows=[['Indicador','Júnior','Pleno','Sênior'],['Reuniões realizadas/mês','16','24','32'],['Comparec.','≥ 65%','≥ 70%','≥ 75%'],['Qualidade aceita','≥ 75%','≥ 80%','≥ 85%'],['Lead → reunião agendada','≥ 8%','≥ 10%','≥ 12%'],['CRM e qualificação completos','≥ 95%','≥ 95%','≥ 98%'],['QA das conversas da IA','≥ 90%','≥ 95%','≥ 95%'],['Opt-out em reativações','≤ 3%','≤ 2%','≤ 2%']]
    table(s,.62,2.05,12.1,rows,[5.2,2.3,2.3,2.3],.52,14)
    note(s,'Critérios qualitativos: organização, aderência ao processo, postura profissional e colaboração com o time.',6.35)
    prs.save(OUT/'Plano-de-Carreira-SDR-Lopes-Mundi.pptx')

if __name__=='__main__': consultor(); sdr(); print('ok')
