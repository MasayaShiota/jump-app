"""手・グラブ・スパイクのメッシュ生成 → 全メッシュを src/data/meshes.bin へ量子化梱包。 python3 tools/parts.py bind.json tmp_dir src/data/meshes.bin"""
import sys; from body import *; from scipy.spatial import cKDTree; import struct
H = B['HAND']; hq = qmat(B['bind']['handR']['q']); hp = np.array(B['bind']['handR']['p'])
FR = {'i': (.0098, .0082, .0074), 'm': (.0100, .0084, .0075), 'r': (.0096, .0080, .0071), 'l': (.0086, .0071, .0064), 't': (.0130, .0112, .0088)}
def fing(P, f): a, b, c = map(np.array, H[f]); r = FR[f]; m = b*.45+c*.55; return smin(cone(P, a, b, r[0], r[1]), smin(cone(P, b, m, r[1]*1.03, r[1]*.94), cone(P, m, c, r[1]*.95, r[2]), .003), .004)
def palm(P):
    d = 1e3; pts = {'i': (-.013, -.012), 'm': (-.003, -.010), 'r': (.006, -.010), 'l': (.014, -.013)}
    for f in 'imrl': a = np.array(H[f][0]); b = np.array([pts[f][0], pts[f][1], 0]); d = smin(d, cone(P, b, a, .0135, .0118), .016)
    d = smin(d, ell(P, (-.024, -.044, .013), (.0155, .034, .0145), rot('z', -24)), .014); d = smin(d, ell(P, (.024, -.045, .009), (.0135, .036, .012), rot('z', 9)), .014)
    d = smin(d, ell(P, (0, .004, 0), (.018, .028, .0135)), .012); return smax(d, -ell(P, (0, -.052, .026), (.018, .026, .012)), .012)
def hand(P):
    d = palm(P)
    for f in 'imrl': d = smin(d, fing(P, f), .007)
    return smin(d, smin(fing(P, 't'), cone(P, (-.013, -.012, .006), H['t'][0], .013, .0135), .008), .011)
def hand_weights(P):
    W = np.zeros((len(P), NB)); fs = 'imrlt'; dp = palm(P); D = np.stack([fing(P, f) for f in fs], 1); e = np.exp(-np.c_[dp, D].clip(-.03, .2)/.0022); e /= e.sum(1, keepdims=True); W[:, BI['handR']] += e[:, 0]
    for k, f in enumerate(fs):
        a, b, c = map(np.array, H[f]); u1 = (b-a)/np.linalg.norm(b-a); s0 = (P-a) @ u1; s1 = (P-b) @ ((c-b)/np.linalg.norm(c-b)); w0 = np.clip(.5+s0/.016, 0, 1); w1 = np.clip(.5+s1/.012, 0, 1); E = e[:, 1+k]
        W[:, BI['handR']] += E*(1-w0); W[:, BI[f+'1R']] += E*w0*(1-w1); W[:, BI[f+'2R']] += E*w0*w1
    y = P[:, 1]; k = np.clip((y-.006)/.03, 0, 1)*.5; W *= 1-k[:, None]; W[:, BI['h_wrR']] += k; return W
def bez(pts, n=24): t = np.linspace(0, 1, n)[:, None]; a, b, c = map(np.array, pts); return a*(1-t)**2+2*b*t*(1-t)+c*t*t
def tube(P, c, r0, r1): # 折線チューブ
    d = np.full(P.shape[:-1], 1e3); n = len(c)-1
    for i in range(n): d = np.minimum(d, cone(P, c[i], c[i+1], r0+(r1-r0)*i/n, r0+(r1-r0)*(i+1)/n))
    return d
GF = {'i': [(-.036, -.050, .004), (-.050, -.165, .002), (-.050, -.258, .066)], 'm': [(-.012, -.054, .000), (-.017, -.180, -.004), (-.018, -.272, .066)], 'r': [(.014, -.052, .002), (.017, -.172, -.002), (.015, -.262, .070)], 'l': [(.038, -.044, .008), (.050, -.148, .006), (.046, -.236, .078)], 't': [(-.030, -.010, .016), (-.094, -.070, .026), (-.108, -.190, .104)]}
def patch(fn, r, n=46): u, v = np.meshgrid(np.linspace(0, 1, n), np.linspace(0, 1, n)); return cKDTree(fn(u.ravel()[:, None], v.ravel()[:, None])), r
TI, TT = bez(GF['i'], 60), bez(GF['t'], 60)
def web(u, v): i = np.clip((.50+.50*v)*59, 0, 59).astype(int)[:, 0]; a, b = TI[i], TT[i]; p = a*(1-u)+b*u; return p+np.array([0, -.016, -.020])*np.sin(np.pi*u)*1.0
def cup(u, v): x = -.048+.098*u; y = -.0-.150*v; return np.c_[x, y, .012+.030*((u-.45)*2)**2*(.5+.5*v)-.010*np.sin(np.pi*v)]
WEB, CUP = patch(web, .0052), patch(cup, .015)
def glove(P):
    sh = P.shape[:-1]; Q = P.reshape(-1, 3); q = lambda T: (T[0].query(Q)[0]-T[1]).reshape(sh); d = q(CUP)
    for f, r in (('i', (.0200, .0172)), ('m', (.0195, .0170)), ('r', (.0195, .0168)), ('l', (.0215, .0175)), ('t', (.0250, .0180))): d = smin(d, tube(P, bez(GF[f], 14), *r), .0065 if f != 't' else .012)
    d = smin(d, ell(P, (-.032, -.030, .024), (.026, .046, .020), rot('z', -18)), .014); d = smin(d, ell(P, (.043, -.040, .024), (.020, .052, .020), rot('z', 8)), .014)
    d = smin(d, ell(P, (.002, -.022, .004), (.044, .040, .022)), .014); W = q(WEB); hole = np.sin((P[..., 1]+P[..., 0]*.4)*330)*.0011; d = smin(d, W+hole, .004)
    cuff = np.maximum((np.sqrt((P[..., 0]/.040)**2+((P[..., 2]-.004)/.032)**2)-1)*.034, np.abs(P[..., 1]-.012)-.024); d = smin(d, cuff, .012)
    for a in (.42, .72):  # 指間のレース
        c = np.array([bez(GF[f], 50)[int(a*49)] for f in 'imrl'])+np.array([0, 0, .013]); d = smin(d, tube(P, c, .0036, .0036), .003)
    return d
ZS = [-.066, -.058, -.045, -.02, .01, .05, .09, .13, .165, .195, .212, .219]
wL = PchipInterpolator(ZS, [.002, .020, .031, .035, .034, .034, .041, .047, .045, .033, .016, .002]); tp = PchipInterpolator(ZS, [-.045, -.022, -.010, .004, -.006, -.026, -.040, -.049, -.055, -.060, -.066, -.072]); cx = PchipInterpolator(ZS, [0, 0, 0, 0, 0, .001, .002, .002, -.001, -.006, -.010, -.011])
def shoe_parts(P): # 右足基準: 外側 = -x → 内側へ緩く弯曲
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; zc = np.clip(z, -.066, .219); w = wL(zc)+1e-4; yt = tp(zc); yb = -.088; c = (yt+yb)/2; hh = (yt-yb)/2+.002; X = x+cx(zc); over = np.abs(z-zc); n = 2.4
    up = (((np.abs(X)/w)**n+(np.abs(y-c)/hh)**n)**(1/n)-1)*np.minimum(w, hh)+over; up = smin(up, cone(P, (0, -.045, -.014), (0, .016, -.010), .040, .041), .022); up = smax(up, y-.020, .006)
    ws = wL(zc)+.0045; sole = np.maximum(np.abs(X)-ws, np.abs(y+.079)-.0055)+over; sole = smax(np.abs(X)-ws, np.abs(y+.079)-.0055, .004)+over; cl = np.full(y.shape, 1e3)
    for a, b in ((.028, .150), (-.028, .150), (.034, .105), (-.034, .105), (.0, .186), (.022, -.035), (-.022, -.035)): cl = np.minimum(cl, cone(P, (a, -.082, b), (a, -.0905, b), .0062, .0040))
    la = np.full(y.shape, 1e3)
    for i in range(5): zz = .030+.019*i; yy = float(tp(zz))+.0015; la = np.minimum(la, cone(P, (-.017, yy-.004, zz), (.017, yy-.004, zz+.004), .0030, .0030)); la = np.minimum(la, cone(P, (.0, yy, zz), (.0, yy-.0005, zz+.003), .0032, .0032))
    return up, sole, cl, la
def shoe(P): u, s, c, l = shoe_parts(P); return np.minimum(smin(smin(u, s, .003), c, .002), l)
def rigid(P, *bw):
    W = np.zeros((len(P), NB))
    for b, w in bw: W[:, BI[b]] = w
    return W
def quant(files, out):
    head, blob = [], b''
    def put(a):
        nonlocal blob; o = len(blob); blob += a.tobytes(); blob += b'\0'*((-len(blob)) % 4); return [o, a.size]
    for name, z in files:
        V, N, T, I, W = z['V'], z['N'], z['T'], z['I'], z['W']; lo, hi = V.min(0), V.max(0); sc = (hi-lo).max()/65535; w = np.round(W*255).astype(int); w[:, 0] += 255-w.sum(1)
        # 頂点キャッシュ/圧縮のため出現順に並べ替え
        q = np.zeros((len(V), 4), np.uint16); q[:, :3] = np.round((V-lo)/sc); n = np.zeros((len(V), 4), np.int8); n[:, :3] = np.round(N*127); n[:, 3] = np.round(z['AO']*127)
        a = np.zeros((len(V), 4), np.uint8); a[:, 0] = np.clip(z['band']/4*255, 0, 255); a[:, 1] = z['jid']; a[:, 2] = np.round(np.clip(z['low'], -1, 1)*127+128); a[:, 3] = z['mat'] if 'mat' in z else 0
        head.append(dict(name=name, n=len(V), lo=lo.tolist(), sc=float(sc), pos=put(q), nor=put(n), si=put(I), sw=put(w.astype(np.uint8)), at=put(a), ix=put(T.astype(np.uint16).ravel()))); print(name, len(V), len(T))
    h = json.dumps(dict(meshes=head, bones=B['bones'], jid=JID)).encode(); h += b' '*((-len(h)) % 4); open(out, 'wb').write(struct.pack('<I', len(h))+h+blob); print('bytes', 4+len(h)+len(blob))
if __name__ == '__main__':
    none = lambda n: dict(band=np.full(n, 9.), jid=np.zeros(n), low=np.full(n, -1.))
    V, N, T = mesh(hand, (-.085, -.20, -.03), (.065, .035, .055), .0029); W = hand_weights(V); Vw, Nw = V @ hq.T + hp, N @ hq.T; pack('hand', Vw, Nw, T, W, **none(len(V)))
    gq = qmat(B['bind']['handL']['q']); gp = np.array(B['bind']['handL']['p']); m = np.array([-1, 1, 1])
    V, N, T = mesh(glove, (-.15, -.32, -.04), (.10, .06, .14), .0040); pack('glove', (V*m) @ gq.T + gp, (N*m) @ gq.T, T[:, ::-1], rigid(V, ('handL', 1)), **none(len(V)))
    for s, sg in (('R', 1), ('L', -1)):
        V, N, T = mesh(shoe, (-.065, -.10, -.08), (.065, .032, .235), .0046, .35); u, so, c, l = shoe_parts(V); mat = np.where(l < .0014, 2, np.where(np.minimum(so, c) < u-.0005, 1, 0)); m = np.array([sg, 1, 1]); p = np.array(B['bind']['foot'+s]['p'])
        t = np.clip((V[:, 2]-.132)/.045+.5, 0, 1); pack('shoe'+s, V*m+p, N*m, T[:, ::sg], rigid(V, ('foot'+s, 1-t), ('toe'+s, t)), **none(len(V)), mat=mat)
    quant([(n, np.load(f'{OUT}/{n}.npz')) for n in ('body', 'bodyLo', 'hand', 'glove', 'shoeR', 'shoeL')], sys.argv[3])
