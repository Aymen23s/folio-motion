"""Build original local SVG sample artwork. The clips are optional generated crops of the posters."""
from pathlib import Path
from random import Random
from math import sin, cos, pi

out = Path("public/demo")
out.mkdir(parents=True, exist_ok=True)
palettes = {
    "dune": ["#241b46","#b2687c","#fdbb85","#ffc990","#f9be91","#b36a70","#523a5c","#261f47","#9f756e"],
    "signal":["#11192b","#324769","#426678","#d4e2d7","#adf7d8","#385167","#1c2c4b","#101d30","#8ec4ce"],
    "tide":["#0c2940","#2a7183","#e2a278","#ffd2a0","#ffbf97","#597b88","#314b67","#14283d","#94bec3"],
    "cool":["#152847","#526c92","#aec5df","#cce7eb","#dbe8ee","#8d9eb4","#3e5e85","#203754","#668aa5"],
    "warm":["#392141","#b27178","#ffc5a2","#ffcf96","#ffe2b9","#c58986","#754e68","#30263f","#d69b83"],
}
def scene(theme, wide=False):
    c=palettes[theme]; W=960 if wide else 540; H=720 if wide else 960
    R=Random(42)
    body=f'<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="{c[0]}"/><stop offset=".51" stop-color="{c[1]}"/><stop offset="1" stop-color="{c[2]}"/></linearGradient><radialGradient id="halo"><stop stop-color="{c[3]}" stop-opacity=".6"/><stop offset="1" stop-color="{c[3]}" stop-opacity="0"/></radialGradient><linearGradient id="front" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="{c[6]}"/><stop offset="1" stop-color="{c[7]}"/></linearGradient></defs><rect width="{W}" height="{H}" fill="url(#sky)"/>'
    for i in range(110):
        x=R.randrange(W); y=R.randrange(round(H*.50)); r=R.choice([.45,.7,1.1,1.4]); o=R.uniform(.12,.53)
        body+=f'<circle cx="{x}" cy="{y}" r="{r}" opacity="{o:.2f}" fill="{c[4]}"/>'
    cx=W*.59; cy=H*.34; rad=H*.12
    body+=f'<circle cx="{cx}" cy="{cy}" r="{rad*2.15}" fill="url(#halo)"/><circle cx="{cx}" cy="{cy}" r="{rad}" fill="{c[3]}"/>'
    if theme=="signal":
        for k in [1.24,1.52,1.85]:
            body+=f'<ellipse cx="{cx}" cy="{cy}" rx="{rad*k}" ry="{rad*.42*k}" fill="none" stroke="{c[4]}" transform="rotate(-22 {cx} {cy})" stroke-width="1.4" opacity=".7"/>'
        body+=f'<path d="M{cx} {cy-rad*1.7} v{rad*3.4}" stroke="{c[4]}" stroke-width="1" stroke-dasharray="5 9" opacity=".4"/>'
    body+=f'<g transform="scale({W/1000} {H/1000})">'
    body+=f'<path d="M0 510 L120 440 250 500 370 388 510 518 670 399 790 451 1000 330V1000H0Z" fill="{c[5]}"/>'
    body+=f'<path d="M0 570 C120 500 220 515 320 585S550 650 690 529 890 428 1000 480 V1000H0Z" fill="{c[6]}"/>'
    body+=f'<path d="M0 688 C165 562 288 842 460 665 S780 578 1000 669V1000H0Z" fill="url(#front)"/>'
    if theme=="tide":
        for i in range(22):
            y=660+i*16; body+=f'<path d="M-10 {y} Q255 {y+28} 500 {y} T1020 {y+10}" fill="none" stroke="{c[8]}" opacity="{.36-i*.012:.2f}" stroke-width="{1.2+i*.04}"/>'
    else:
        body+=f'<path d="M510 700 C660 730 460 795 525 850 S760 965 490 1000H345 C644 916 450 890 431 858S564 739 510 700Z" fill="{c[8]}" opacity=".64"/>'
        for i in range(21):
            y=675+i*17; body+=f'<path d="M-40 {y+15} Q150 {y-50} 340 {y+20} T1050 {y+7}" fill="none" stroke="{c[8]}" opacity=".19" stroke-width="1.2"/>'
    for i in range(180):
        x=R.randrange(1000);y=R.randrange(680,1000);body+=f'<circle cx="{x}" cy="{y}" r="{R.choice([.5,.8,1.2])}" opacity=".14" fill="{c[4]}"/>'
    return W,H,body+"</g>"
def svg(w,h,content):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{content}</svg>'
def write(name,w,h,body): (out/(name+".svg")).write_text(svg(w,h,body))
for name in palettes:
    w,h,body=scene(name,wide=name in ("warm","cool"))
    write(name,w,h,body)
# Hero portrait: a designed print of the same visual family, with a conservation border.
w,h,body=scene("dune")
write("hero",600,800,'<rect x="0" y="0" width="600" height="800" rx="17" fill="#fff6eb"/>'+
      '<svg xmlns="http://www.w3.org/2000/svg" x="18" y="18" width="564" height="704" viewBox="0 100 540 674" preserveAspectRatio="xMidYMid slice">'+body+'</svg>'+
      '<g fill="#191123" font-family="sans-serif"><text x="24" y="753" font-size="22" font-weight="700" letter-spacing="3">AFTER LIGHT</text><text x="576" y="751" text-anchor="end" font-size="12" letter-spacing="1.2">STUDY / 01</text><path d="M24 767H576" stroke="#191123" opacity=".4"/><text x="24" y="787" font-size="11" letter-spacing="2">FOLIO MOTION / SAMPLE ART</text></g>')
def embed(theme,x,y,w,h,wide=False):
    iw,ih,body=scene(theme,wide)
    # Separate IDs for multiple nested SVGs.
    suffix=f"_{x}_{y}"
    for id in ("sky","halo","front"):
        body=body.replace(f'id="{id}"',f'id="{id}{suffix}"').replace(f'url(#{id})',f'url(#{id}{suffix})')
    return f'<svg xmlns="http://www.w3.org/2000/svg" x="{x}" y="{y}" width="{w}" height="{h}" viewBox="0 0 {iw} {ih}" preserveAspectRatio="xMidYMid slice">{body}</svg>'
for name,grid in [("screen",True),("grade",False)]:
    if grid:
        body='<rect width="960" height="560" fill="#191123"/><g font-family="sans-serif" fill="#fff6eb"><text x="42" y="46" font-size="15" letter-spacing="3">FOLIO MOTION / DEMO</text><text x="480" y="106" font-size="42" font-weight="700" text-anchor="middle">Three quiet studies.</text></g>'
        for i,t in enumerate(["dune","signal","tide"]): body+=embed(t,154+i*224,150,204,340)
        body+='<g fill="#fe8660"><circle cx="460" cy="522" r="4"/><rect x="472" y="518" width="16" height="8" rx="4"/><circle cx="500" cy="522" r="4"/></g>'
    else:
        body='<rect width="960" height="560" fill="#fff6eb"/><g font-family="sans-serif" fill="#191123"><text x="38" y="51" font-size="15" letter-spacing="3">FOLIO MOTION / DEMO</text><text x="38" y="148" font-size="43" font-weight="700">One frame.</text><text x="38" y="198" font-size="43" font-weight="700">Two moods.</text><text x="38" y="245" font-size="16">Compare the color grades.</text></g>'
        body+=embed("cool",360,103,272,360,True)+embed("warm",632,103,272,360,True)
        body+='<path d="M632 103V463" stroke="#fff6eb" stroke-width="3"/><circle cx="632" cy="283" r="18" fill="#fff6eb"/><path d="m626 278 -5 5 5 5m12-10 5 5-5 5" stroke="#191123" fill="none" stroke-width="2"/>'
    write(name+"-desktop",960,560,body)
    phone='<rect width="270" height="585" fill="'+("#191123" if grid else "#fff6eb")+'"/>'
    phone+='<g font-family="sans-serif" fill="'+("#fff6eb" if grid else "#191123")+'"><text x="20" y="39" font-size="9" letter-spacing="1">FOLIO MOTION / DEMO</text><text x="20" y="74" font-size="24" font-weight="700">'+("Quiet studies." if grid else "Two moods.")+'</text></g>'
    phone+=embed("signal" if grid else "warm",22,108,226,398 if grid else 270,not grid)
    if not grid: phone+='<path d="M135 108V378" stroke="#fff6eb" stroke-width="2"/><circle cx="135" cy="243" r="14" fill="#fff6eb"/><path d="M129 243h12" stroke="#191123" stroke-width="2"/>'
    phone+='<g fill="#fe8660"><circle cx="115" cy="538" r="4"/><rect x="125" y="534" width="16" height="8" rx="4"/><circle cx="151" cy="538" r="4"/></g>'
    write(name+"-phone",270,585,phone)
