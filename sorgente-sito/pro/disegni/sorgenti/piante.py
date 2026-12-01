# Le due piante della home, disegnate come piante da architetto (muri pieni, gradini, senso di salita, cabina con le ante).
INK='#0d2242'; MID='#3d5472'; TR='#7f8ca0'; ACT='#cc4119'; TINT='#ffe1d8'
def pianta(fuori):
    o=[]
    L,R,T,B,th=14,146,44,190,7
    il,ir,it,ib=L+th,R-th,T+th,B-th          # filo interno dei muri
    ly0,ly1=72,152                            # rampe tra i due pianerottoli
    wl,wr=(76,84) if fuori else (60,100)      # pozzo della scala
    # pavimento
    o.append(f'<rect x="{L}" y="{T}" width="{R-L}" height="{B-T}" fill="#fff"/>')
    # gradini
    d=''.join(f'M{il} {y}H{wl}M{wr} {y}H{ir}' for y in range(ly0,ly1+1,8))
    o.append(f'<path d="{d}" stroke="{TR}" stroke-width="1.1"/>')
    # corrimano sul pozzo
    o.append(f'<path d="M{wl} {ly0-3}V{ly1+3}M{wr} {ly0-3}V{ly1+3}" stroke="{INK}" stroke-width="1.6"/>')
    if fuori: o.append(f'<path d="M{wl} {ly0-3}H{wr}M{wl} {ly1+3}H{wr}" stroke="{INK}" stroke-width="1.6"/>')
    # senso di salita: pallino alla partenza, freccia all'arrivo
    cl=(il+wl)/2; cr=(wr+ir)/2; ty=(it+ly0)/2
    o.append(f'<path d="M{cl} {ly1+6}V{ty}H{cr}V{ly1-4}" stroke="{MID}" stroke-width="1.1" fill="none" stroke-linejoin="miter"/>')
    o.append(f'<path d="M{cr-3.5} {ly1-10}L{cr} {ly1-3}L{cr+3.5} {ly1-10}" stroke="{MID}" stroke-width="1.1" fill="none"/>')
    o.append(f'<circle cx="{cl}" cy="{ly1+6}" r="2" fill="{MID}"/>')
    # muri pieni, con i vani delle porte degli alloggi e l'apertura in alto
    g0,g1=(62,98) if fuori else (66,94)       # apertura sul muro in alto
    dy0,dy1=160,178                           # porte degli alloggi sul pianerottolo in basso
    muri=[(L,T,g0-L,th),(g1,T,R-g1,th),(L,B-th,R-L,th),(L,T,th,dy0-T),(L,dy1,th,B-dy1),(R-th,T,th,dy0-T),(R-th,dy1,th,B-dy1)]
    o.append(''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{INK}"/>' for x,y,w,h in muri))
    # porte degli alloggi: anta e arco di apertura
    o.append(f'<path d="M{il} {dy1}H{il+18}M{ir} {dy1}H{ir-18}" stroke="{INK}" stroke-width="1.4"/>')
    o.append(f'<path d="M{il+18} {dy1}A18 18 0 0 0 {il} {dy0}M{ir-18} {dy1}A18 18 0 0 1 {ir} {dy0}" stroke="{TR}" stroke-width="1" fill="none"/>')
    if fuori:
        # vano esterno appoggiato alla facciata, cabina e ante verso il pianerottolo
        o.append(f'<path d="M{g0-3} {T}V9H{g1+3}V{T}" stroke="{INK}" stroke-width="3" fill="#fff" stroke-linejoin="miter"/>')
        o.append(f'<rect x="{g0+3}" y="14" width="{g1-g0-6}" height="24" fill="{TINT}" stroke="{ACT}" stroke-width="1.8"/>')
        o.append(f'<rect x="{g0+4}" y="41" width="15" height="2.2" fill="{ACT}"/><rect x="{g0+17}" y="44.6" width="15" height="2.2" fill="{ACT}"/>')
        o.append(f'<path d="M{g0} {it}H{g1}" stroke="{INK}" stroke-width="1"/>')
    else:
        # finestra sul muro in alto
        o.append(f'<path d="M{g0} {T+.7}H{g1}M{g0} {T+th/2}H{g1}M{g0} {it-.7}H{g1}" stroke="{INK}" stroke-width="1"/>')
        # vano nel pozzo della scala, cabina e ante verso il pianerottolo in basso
        o.append(f'<rect x="{wl+3}" y="{ly0+20}" width="{wr-wl-6}" height="{ly1-ly0-20}" fill="#fff" stroke="{INK}" stroke-width="1.6"/>')
        o.append(f'<rect x="{wl+7}" y="{ly0+25}" width="{wr-wl-14}" height="{ly1-ly0-37}" fill="{TINT}" stroke="{ACT}" stroke-width="1.8"/>')
        o.append(f'<rect x="{wl+7}" y="{ly1-9.6}" width="14" height="2.2" fill="{ACT}"/><rect x="{wl+19}" y="{ly1-6}" width="14" height="2.2" fill="{ACT}"/>')
    lab='Pianta: l’ascensore sta in un vano esterno, lungo la facciata' if fuori else 'Pianta: l’ascensore sta tra le due rampe della scala'
    return f'<svg class="h-plan" viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{lab}"><g stroke-linecap="butt" fill="none">\n'+'\n'.join(o)+'\n</g></svg>\n'
open('pianta-dentro.svg','w',encoding='utf-8').write(pianta(False))
open('pianta-fuori.svg','w',encoding='utf-8').write(pianta(True))
