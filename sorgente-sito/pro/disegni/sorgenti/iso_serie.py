# Disegni delle sezioni in assonometria, stessa mano dell'ascensore esterno e del miniascensore.
# Genera montacarichi.svg, cancello.svg, citofono.svg
import re
U=(0.89,-0.455); V=(0.94,0.343)
CTX='stroke="#919ba9" stroke-width="1.25"'; INK='stroke="#263446" stroke-width="2"'; ACT='#d8431b'
class Scena:
    def __init__(s,ox,oy,k=1.0): s.ox,s.oy,s.k=ox,oy,k; s.o=[]
    def P(s,x,y,z): return (s.ox+s.k*(x*U[0]+y*V[0]), s.oy+s.k*(x*U[1]+y*V[1]-z))
    def pts(s,p): return ' '.join('%.1f,%.1f'%s.P(*q) for q in p)
    def poly(s,p,fill,extra=''): s.o.append('<polygon points="%s" fill="%s" %s/>'%(s.pts(p),fill,extra))
    def line(s,p,extra=''): s.o.append('<polyline points="%s" fill="none" %s/>'%(s.pts(p),extra))
    def raw(s,t): s.o.append(t)
    def box(s,x0,x1,y0,y1,z0,z1,f=('#f6f7f9','#dfe4ea','#eef1f5'),extra=CTX):
        s.poly(fx(x0,y0,y1,z0,z1),f[0],extra); s.poly(fy(y1,x0,x1,z0,z1),f[1],extra); s.poly(fz(z1,x0,x1,y0,y1),f[2],extra)
    def svg(s,vb,label):
        t='<svg viewBox="%s" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="%s" class="sc-schema" fill="none" stroke-linejoin="round" stroke-linecap="round">\n%s\n</svg>\n'%(vb,label,'\n'.join(s.o))
        xs=[float(m.group(1)) for m in re.finditer(r'(-?\d+\.\d),(-?\d+\.\d)',t)]; ys=[float(m.group(2)) for m in re.finditer(r'(-?\d+\.\d),(-?\d+\.\d)',t)]
        print(label[:30],'x %.0f..%.0f y %.0f..%.0f'%(min(xs),max(xs),min(ys),max(ys)))
        return t
def fx(x,y0,y1,z0,z1): return [(x,y0,z0),(x,y1,z0),(x,y1,z1),(x,y0,z1)]
def fy(y,x0,x1,z0,z1): return [(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)]
def fz(z,x0,x1,y0,y1): return [(x0,y0,z),(x1,y0,z),(x1,y1,z),(x0,y1,z)]

def due_piani(s,Xs,W,D,H,Hu,t,finestra=True):
    s.poly(fz(0,0,Xs,0,D),'#e1e4e9',CTX)
    s.poly(fy(0,0,Xs,0,H),'#f3f4f6',CTX)
    s.poly(fy(0,Xs,W,H,H+Hu),'#f3f4f6',CTX); s.poly(fx(W,0,D,H,H+Hu),'#eceff3',CTX)
    if finestra:
        s.poly(fx(W,118,166,H+24,H+58),'#dde1e7',CTX); s.line([(W,142,H+24),(W,142,H+58)],CTX)
    s.poly(fz(H,Xs,W,0,D),'#eef1f5',CTX)
    s.poly(fx(Xs,0,D,0,H-t),'#f3f4f6',CTX)
    s.poly(fx(Xs,0,D,H-t,H),'#c9d0da','stroke="#263446" stroke-width="1.5"')

def montacarichi():
    s=Scena(64,262); Xs,W,D,H,Hu,t=92,196,188,86,70,9
    due_piani(s,Xs,W,D,H,Hu,t)
    # scatole sul piano di sopra
    s.box(150,180,14,44,H,H+22); s.box(154,176,18,40,H+22,H+40); s.box(156,184,50,74,H,H+18)
    # vano del montacarichi, in lamiera
    x0,x1,y0,y1=Xs,Xs+62,60,136; ZT=H+Hu+8
    s.raw('<g %s>'%INK)
    s.poly(fx(x0,y0,y1,0,ZT),'#d5dbe3'); s.poly(fy(y1,x0,x1,H,ZT),'#b3bdca'); s.poly(fz(ZT,x0,x1,y0,y1),'#eaeef3')
    s.raw('</g>')
    for z in (H-t,H): s.line([(x0,y0,z),(x0,y1,z)],'stroke="#263446" stroke-width="2.6"')
    # bocca di carico al piano terra, con l'interno della cabina
    a0,a1,az=y0+9,y1-9,62
    s.raw('<clipPath id="mc-bocca"><polygon points="%s"/></clipPath><g clip-path="url(#mc-bocca)">'%s.pts(fx(x0,a0,a1,0,az)))
    s.poly(fx(x0,a0-30,a1+30,-20,az+30),'#7c899c','stroke="none"')
    s.poly(fx(x0+54,a0,a1+40,0,az+40),'#aeb9c7','stroke="none"'); s.poly(fy(a0,x0,x0+54,0,az+40),'#93a0b2','stroke="none"'); s.poly(fz(0,x0,x0+54,a0,a1),'#d3d9e1',CTX)
    s.box(x0+14,x0+40,a0+12,a0+40,0,24,('#f6f7f9','#dfe4ea','#eef1f5'),'stroke="#263446" stroke-width="1.4"')
    s.line([(x0+14,a0+26,0),(x0+14,a0+26,24)],'stroke="#263446" stroke-width="1"')
    s.raw('</g>')
    # serranda mezza alzata
    s.poly(fx(x0,a0,a1,az-16,az),'#c3cbd7','stroke="#263446" stroke-width="1.4"')
    for z in (az-11,az-6): s.line([(x0,a0,z),(x0,a1,z)],'stroke="#263446" stroke-width="1"')
    s.poly(fx(x0,a0,a1,0,az),'none','stroke="%s" stroke-width="3"'%ACT)
    s.poly(fz(0,x0-10,x0,a0,a1),'#fff','stroke="%s" stroke-width="2"'%ACT)
    # porta al piano di sopra, sul fianco del vano
    b0,b1=x0+9,x1-9
    s.poly(fy(y1,b0,b1,H,H+54),'#c9d1dc',INK)
    for z in (H+11,H+22,H+33,H+44): s.line([(b0,y1,z),(b1,y1,z)],'stroke="#263446" stroke-width="1"')
    # pulsantiera e corsa
    s.poly(fx(Xs,y1+8,y1+14,28,44),'#fff','stroke="#263446" stroke-width="1.5"')
    s.line([(Xs,y1+26,14),(Xs,y1+26,H+44)],'stroke="%s" stroke-width="2"'%ACT)
    s.line([(Xs,y1+21,22),(Xs,y1+26,14),(Xs,y1+31,22)],'stroke="%s" stroke-width="2"'%ACT); s.line([(Xs,y1+21,H+36),(Xs,y1+26,H+44),(Xs,y1+31,H+36)],'stroke="%s" stroke-width="2"'%ACT)
    # carrello con un collo davanti alla bocca
    cx0,cx1,cy0,cy1=24,58,82,112
    s.poly(fz(7,cx0,cx1,cy0,cy1),'#a5afbc',INK); s.poly(fx(cx0,cy0,cy1,4,7),'#8190a4',INK); s.poly(fy(cy1,cx0,cx1,4,7),'#8190a4',INK)
    s.box(cx0+8,cx1-2,cy0+3,cy1-3,7,31,('#f6f7f9','#dfe4ea','#eef1f5'),'stroke="#263446" stroke-width="1.4"')
    s.line([(cx0,cy0+2,7),(cx0,cy0+2,46),(cx0,cy1-2,46),(cx0,cy1-2,7)],'stroke="#263446" stroke-width="2.4"')
    for q in [(cx0+4,cy1,0),(cx1-4,cy1,0),(cx0+4,cy0,0)]:
        x,y=s.P(*q); s.raw('<circle cx="%.1f" cy="%.1f" r="3.4" fill="#263446"/>'%(x,y-3.4))
    return s.svg('40 6 396 330','Montacarichi tra due livelli: la bocca di carico al piano terra con un carrello davanti, la porta al piano di sopra')

def cancello():
    s=Scena(96,196,1.25)
    # cortile (davanti), strada oltre il muro, passo carraio
    s.poly(fz(0,8,52,0,230),'#d9dee6',CTX)
    s.poly(fz(0,-72,8,0,230),'#e1e4e9',CTX)
    s.line([(-72,68,0),(52,68,0)],'stroke="#919ba9" stroke-width="1" stroke-dasharray="2 6"'); s.line([(-72,148,0),(52,148,0)],'stroke="#919ba9" stroke-width="1" stroke-dasharray="2 6"')
    # muro con i due pilastri
    for a,b in [(0,56),(160,230)]: s.box(0,8,a,b,0,40,('#f6f7f9','#dfe4ea','#eef1f5'))
    for a,b in [(56,68),(148,160)]: s.box(-1,9,a,b,0,50,('#eef1f5','#d3d9e2','#f6f7f9'),'stroke="#263446" stroke-width="1.8"')
    # guida a terra
    s.line([(-7,60,0),(-7,226,0)],'stroke="#263446" stroke-width="2.2"')
    # fotocellule e raggio
    for y in (62,154): s.poly(fx(-1.5,y-2.5,y+2.5,14,23),'#fff','stroke="%s" stroke-width="1.8"'%ACT)
    s.line([(-1.5,65,18.5),(-1.5,151,18.5)],'stroke="%s" stroke-width="1.5" stroke-dasharray="3 5" class="dis-raggio"'%ACT)
    # anta scorrevole, mezza aperta (nel sito si muove)
    g0,g1,gh=104,190,38
    s.raw('<g class="dis-anta">')
    s.poly(fx(-7,g0,g1,3,gh),'#ffffff','stroke="#263446" stroke-width="2.6" fill-opacity=".4"')
    for i in range(1,14):
        y=g0+i*(g1-g0)/14; s.line([(-7,y,3),(-7,y,gh)],'stroke="#263446" stroke-width="1.4"')
    s.line([(-7,g0,gh*.55),(-7,g1,gh*.55)],'stroke="#263446" stroke-width="1.4"')
    s.line([(-7,g0,5.5),(-7,g1,5.5)],'stroke="%s" stroke-width="2.6"'%ACT)
    s.raw('</g>')
    # motore accanto al pilastro, lampeggiante, senso di apertura
    s.box(-21,-10,163,178,0,19,('#fff','#f4d9d0','#fff'),'stroke="%s" stroke-width="2.2"'%ACT)
    x,y=s.P(4,154,50); s.raw('<rect x="%.1f" y="%.1f" width="10" height="11" rx="3" fill="%s" class="dis-lampo"/>'%(x-5,y-11,ACT))
    s.line([(-40,96,0),(-40,150,0)],'stroke="%s" stroke-width="2.2"'%ACT); s.line([(-34,142,0),(-40,150,0),(-46,142,0)],'stroke="%s" stroke-width="2.2"'%ACT)
    return s.svg('0 100 440 250','Cancello scorrevole visto dal cortile: anta sulla guida a terra, motore accanto al pilastro, fotocellule e lampeggiante')

def citofono():
    s=Scena(64,262); Xs,W,D,H,Hu,t=92,196,188,86,70,9
    due_piani(s,Xs,W,D,H,Hu,t,finestra=False)
    # portone e posto esterno
    s.poly(fx(Xs,58,98,0,64),'#cdd4de',INK); s.line([(Xs,78,0),(Xs,78,64)],INK)
    s.poly(fx(Xs,62,74,22,56),'#eef1f5','stroke="#263446" stroke-width="1.2"'); s.poly(fx(Xs,82,94,22,56),'#eef1f5','stroke="#263446" stroke-width="1.2"')
    s.poly(fz(0,Xs-14,Xs,54,102),'#a5afbc',INK)
    px0,px1,pz0,pz1=110,124,22,58
    s.poly(fx(Xs,px0,px1,pz0,pz1),'#fff','stroke="%s" stroke-width="2.6"'%ACT)
    x,y=s.P(Xs,117,51); s.raw('<circle cx="%.1f" cy="%.1f" r="3.2" fill="#263446"/>'%(x,y))
    for z in (41,35,29): s.line([(Xs,113,z),(Xs,121,z)],'stroke="#263446" stroke-width="1.6"')
    # linea fino al monitor: sale sul muro, attraversa il solaio, arriva alla parete
    my0,my1,mz0,mz1=96,128,H+26,H+50
    s.line([(Xs,117,pz1),(Xs,117,H),(W,117,H),(W,117,mz0)],'stroke="%s" stroke-width="1.8" stroke-dasharray="4 5" class="dis-linea"'%ACT)
    # parete di fondo: monitor, porta dell'alloggio
    s.poly(fx(W,my0,my1,mz0,mz1),'#fff','stroke="%s" stroke-width="2.6"'%ACT)
    s.poly(fx(W,my0+3,my1-9,mz0+3,mz1-3),'#263446','stroke="none"')
    s.poly(fx(W,my0+9,my0+15,mz0+5,mz0+14),'#c6d0dd','stroke="none"'); x,y=s.P(W,my0+12,mz0+18); s.raw('<circle cx="%.1f" cy="%.1f" r="2.6" fill="#c6d0dd"/>'%(x,y))
    for z in (mz0+7,mz0+13,mz0+19):
        x,y=s.P(W,my1-4.5,z); s.raw('<circle cx="%.1f" cy="%.1f" r="1.5" fill="#263446"/>'%(x,y))
    s.poly(fx(W,30,60,H,H+60),'#e2e6ec',CTX); x,y=s.P(W,55,H+30); s.raw('<circle cx="%.1f" cy="%.1f" r="1.6" fill="#263446"/>'%(x,y))
    s.poly(fy(0,128,156,H,H+58),'#e2e6ec',CTX)
    # onde della chiamata
    x,y=s.P(Xs,132,48)
    s.raw('<g class="dis-onde" stroke="%s" stroke-width="1.8"><path d="M%.1f %.1fq5 5 0 12"/><path d="M%.1f %.1fq9 10 0 22"/></g>'%(ACT,x-1,y-4,x+5,y-9))
    return s.svg('40 20 396 316','Videocitofono: il posto esterno accanto al portone e il monitor nell’alloggio al piano di sopra, collegati dalla linea')

open('montacarichi.svg','w',encoding='utf-8').write(montacarichi())
open('cancello.svg','w',encoding='utf-8').write(cancello())
open('citofono.svg','w',encoding='utf-8').write(citofono())
