import json,sys,numpy as np,matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
d=json.load(open(sys.argv[1])); out=sys.argv[2]; times=[float(x) for x in sys.argv[3].split(',')]; views=sys.argv[4].split(',')
J={k:np.array(v).reshape(-1,3) for k,v in d['J'].items()}
B=[('pelvis','l5','k'),('l5','thx','k'),('thx','c7','k'),('c7','head','k'),('head','headTop','k'),('c7','shR','r'),('shR','elR','r'),('elR','wrR','r'),('wrR','haR','r'),('c7','shL','b'),('shL','elL','b'),('elL','wrL','b'),('wrL','haL','b'),('pelvis','hipR','m'),('hipR','knR','m'),('knR','anR','m'),('anR','heR','m'),('heR','toR','m'),('anR','toR','m'),('pelvis','hipL','c'),('hipL','knL','c'),('knL','anL','c'),('anL','heL','c'),('heL','toL','c'),('anL','toL','c')]
P={'3B':lambda p:(p[...,0],p[...,1]),'1B':lambda p:(-p[...,0],p[...,1]),'home':lambda p:(-p[...,2],p[...,1]),'2B':lambda p:(p[...,2],p[...,1]),'top':lambda p:(p[...,0],-p[...,2])}
# 3B側から: 本塁は右...(三塁側から見ると一塁側奥, 本塁は左→ x反転)
P['3B'],P['1B']=(lambda p:(p[...,0],p[...,1])),(lambda p:(-p[...,0],p[...,1]))
fig,ax=plt.subplots(len(views),len(times),figsize=(2.05*len(times),2.6*len(views)),squeeze=False)
for r,v in enumerate(views):
  for c,t in enumerate(times):
    a=ax[r][c]; i=int(np.clip(round(t-d['t0']),0,d['n']-1))
    for p,q,col in B:
      x,y=P[v](np.array([J[p][i],J[q][i]])); a.plot(x,y,col,lw=2.6 if col!='k' else 3)
    hx,hy=P[v]((J['head'][i]+J['headTop'][i])/2); a.add_patch(plt.Circle((hx,hy),.11,fill=False,lw=1.5))
    bx,by=P[v](J['ball'][i]); a.plot(bx,by,'o',color='orange',ms=5)
    cx=P[v](J['pelvis'][i])[0]
    a.set_xlim(cx-1.05,cx+1.05); a.set_ylim(-.35,2.1) if v!='top' else a.set_ylim(-1.2,1.2); a.set_aspect('equal'); a.set_xticks([]);a.set_yticks([]); a.set_title(f'{v} {t:.0f}',fontsize=8)
    if v!='top': a.axhline(0,color='.8',lw=.6)
plt.tight_layout(pad=.2); plt.savefig(out,dpi=78)
