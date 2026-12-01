# Miniascensore in assonometria, stessa mano del disegno "ascensore esterno": genera piattaforma.svg
U=(0.89,-0.455); V=(0.94,0.343)
OX,OY=64,262
def P(x,y,z):
    return (OX+x*U[0]+y*V[0], OY+x*U[1]+y*V[1]-z)
def pts(*p): return ' '.join('%.1f,%.1f'%P(*q) for q in p)
def poly(p,fill,extra=''): return '<polygon points="%s" fill="%s" %s/>'%(pts(*p),fill,extra)
def line(p,extra=''): return '<polyline points="%s" fill="none" %s/>'%(pts(*p),extra)
Xs,W,D=92,196,188; H=86; Hu=78; t=9
x0,x1=Xs,Xs+46; y0,y1=74,120; ZT=H+Hu+10
o=[]
ctx='stroke="#919ba9" stroke-width="1.25"'
main='stroke="#263446" stroke-width="2"'
# pavimento piano terra
o.append(poly([(0,0,0),(Xs,0,0),(Xs,D,0),(0,D,0)],'#e1e4e9',ctx))
# parete di sinistra del piano terra
o.append(poly([(0,0,0),(Xs,0,0),(Xs,0,H),(0,0,H)],'#f3f4f6',ctx))
# pareti di fondo del primo piano
o.append(poly([(Xs,0,H),(W,0,H),(W,0,H+Hu),(Xs,0,H+Hu)],'#f3f4f6',ctx))
o.append(poly([(W,0,H),(W,D,H),(W,D,H+Hu),(W,0,H+Hu)],'#eceff3',ctx))
# finestra sulla parete di fondo e porta sulla parete di sinistra
o.append(poly([(W,112,H+26),(W,160,H+26),(W,160,H+62),(W,112,H+62)],'#dde1e7',ctx))
o.append(line([(W,136,H+26),(W,136,H+62)],ctx))
o.append(poly([(128,0,H),(156,0,H),(156,0,H+58),(128,0,H+58)],'#e2e6ec',ctx))
# solaio del primo piano (sopra)
o.append(poly([(Xs,0,H),(W,0,H),(W,D,H),(Xs,D,H)],'#eef1f5',ctx))
# parete del piano terra e bordo del solaio
o.append(poly([(Xs,0,0),(Xs,D,0),(Xs,D,H-t),(Xs,0,H-t)],'#f3f4f6',ctx))
o.append(poly([(Xs,0,H-t),(Xs,D,H-t),(Xs,D,H),(Xs,0,H)],'#c9d0da','stroke="#263446" stroke-width="1.5"'))
# porta interna al piano terra
o.append(poly([(Xs,22,0),(Xs,50,0),(Xs,50,58),(Xs,22,58)],'#e2e6ec',ctx))
o.append(line([(Xs,45,30),(Xs,47,30)],'stroke="#263446" stroke-width="2"'))
# ringhiera del primo piano
rail='stroke="#3d5472" stroke-width="1.5"'
for a,b in [(0,y0),(y1,D)]:
    o.append(line([(Xs,a,H+26),(Xs,b,H+26)],'stroke="#3d5472" stroke-width="2.4"'))
    n=max(2,int((b-a)/14))
    for i in range(n+1):
        y=a+(b-a)*i/n
        o.append(line([(Xs,y,H),(Xs,y,H+26)],rail))
# vano vetrato: faccia verso chi guarda (sinistra), faccia destra dal solaio in su, tetto
o.append('<g %s>'%main)
o.append(poly([(x0,y0,0),(x0,y1,0),(x0,y1,ZT),(x0,y0,ZT)],'#c6d0dd'))
o.append(poly([(x0,y1,H),(x1,y1,H),(x1,y1,ZT),(x0,y1,ZT)],'#a8b6c9'))
o.append(poly([(x0,y0,ZT),(x1,y0,ZT),(x1,y1,ZT),(x0,y1,ZT)],'#eaeef3'))
# traversi del telaio
for z in (H-t, H, H+Hu*0.55):
    o.append(line([(x0,y0,z),(x0,y1,z)],'stroke-width="3"'))
for z in (H+Hu*0.55,):
    o.append(line([(x0,y1,z),(x1,y1,z)],'stroke-width="3"'))
# montanti
for p in [((x0,y0,0),(x0,y0,ZT)),((x0,y1,0),(x0,y1,ZT)),((x1,y1,H),(x1,y1,ZT))]:
    o.append(line(p,'stroke="#1b2635" stroke-width="3.3"'))
# guide dentro il vetro
o.append(line([(x0,y0+9,H),(x0,y0+9,ZT-4)],'stroke="#2f4158" stroke-width="1.5"'))
o.append(line([(x0,y1-9,H),(x0,y1-9,ZT-4)],'stroke="#2f4158" stroke-width="1.5"'))
o.append(line([(x0+12,y1,H+Hu*0.55),(x0+12,y1,ZT-4)],'stroke="#2f4158" stroke-width="1.5"'))
# cabina al piano terra: portale e ante
dy0,dy1=y0+8,y1-8; dz=62
o.append(poly([(x0,dy0,0),(x0,dy1,0),(x0,dy1,dz),(x0,dy0,dz)],'#f7f8fa','stroke="#d8431b" stroke-width="3"'))
o.append(line([(x0,(dy0+dy1)/2,2),(x0,(dy0+dy1)/2,dz-2)],'stroke="#d8431b" stroke-width="1.6"'))
o.append(poly([(x0,dy0+3,dz+5),(x0,dy1-3,dz+5),(x0,dy1-3,dz+12),(x0,dy0+3,dz+12)],'#263446','stroke="none"'))
# porta di piano al primo piano, sulla faccia destra
ux0,ux1=x0+9,x1-9
o.append(poly([(ux0,y1,H),(ux1,y1,H),(ux1,y1,H+dz-20),(ux0,y1,H+dz-20)],'#f7f8fa','stroke="#212d3d" stroke-width="2"'))
o.append(line([((ux0+ux1)/2,y1,H+2),((ux0+ux1)/2,y1,H+dz-22)],'stroke="#212d3d" stroke-width="1.5"'))
o.append('</g>')
# riflessi sul vetro
o.append(line([(x0,y0+16,ZT-26),(x0,y0+26,ZT-26)],'stroke="#fff" stroke-width="2.4"'))
o.append(line([(x0,y0+16,H+16),(x0,y0+22,H+16)],'stroke="#fff" stroke-width="2.4"'))
# pulsantiere
o.append(poly([(Xs,y1+7,30),(Xs,y1+12,30),(Xs,y1+12,44),(Xs,y1+7,44)],'#fff','stroke="#263446" stroke-width="1.5"'))
# soglia e tappeto di sbarco
o.append(poly([(x0-18,dy0,0),(x0,dy0,0),(x0,dy1,0),(x0-18,dy1,0)],'#a5afbc','stroke="#263446" stroke-width="2"'))
# quota della corsa e freccia
q='stroke="#263447" stroke-width="1" opacity=".8"'
qx,qy=x0,D+16
o.append(line([(qx,qy,0),(qx,qy,H)],q)); o.append(line([(qx,qy-5,0),(qx,qy+5,0)],q)); o.append(line([(qx,qy-5,H),(qx,qy+5,H)],q))
a=P(34,96,0); b=P(74,96,0)
svg='''<svg viewBox="36 0 406 336" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miniascensore in una casa su due piani: il vano vetrato attraversa il solaio, la cabina è al piano terra e la porta del primo piano si apre sul ballatoio" class="sc-schema" fill="none" stroke-linejoin="round" stroke-linecap="round">
%s
<path d="M%.1f %.1fL%.1f %.1fM%.1f %.1fL%.1f %.1fL%.1f %.1f" stroke="#263447" stroke-width="1" opacity=".8"/>
</svg>'''%(('\n'.join(o),a[0],a[1],b[0],b[1])+P(66,91,0)+b+P(67,102,0))
open('/home/user/w/proto-svg/piattaforma.svg','w',encoding='utf-8').write(svg)
xs=[];ys=[]
import re
for m in re.finditer(r'(-?\d+\.\d),(-?\d+\.\d)',svg): xs.append(float(m.group(1))); ys.append(float(m.group(2)))
print(min(xs),max(xs),min(ys),max(ys))
