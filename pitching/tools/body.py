"""人体メッシュ生成(オフライン)。断面プロファイル(8方向半径)のロフト + 筋の滑らかな結合を
符号付き距離場(SDF)として定義し、marching cubes で単一の連続曲面にする。
ウェイトはセグメント軸方向の連鎖補間 × 体節グループの softmin で与える。
使い方: python3 tools/body.py bind.json out_dir"""
import json, sys, numpy as np
from scipy.interpolate import CubicSpline, PchipInterpolator, RegularGridInterpolator
from scipy.ndimage import gaussian_filter, map_coordinates
from skimage.measure import marching_cubes
B = json.load(open(sys.argv[1])); OUT = sys.argv[2]; J = {k: np.array(v) for k, v in B['J'].items()}; BI = {b: i for i, b in enumerate(B['bones'])}; NB = len(BI)
def qmat(q):
    x, y, z, w = q; return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)], [2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)], [2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])
def local(P, bone): b = B['bind'][bone]; return (P - np.array(b['p'])) @ qmat(b['q'])
def smin(a, b, k): h = np.clip(.5 + .5*(b-a)/k, 0, 1); return b + (a-b)*h - k*h*(1-h)
def smax(a, b, k): return -smin(-a, -b, k)
def ell(P, c, r, R=None):
    q = P - np.array(c); q = q @ R if R is not None else q; r = np.array(r); k0 = np.linalg.norm(q/r, axis=-1); k1 = np.linalg.norm(q/(r*r), axis=-1); return k0*(k0-1)/np.maximum(k1, 1e-9)
def cone(P, a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); d = b-a; t = np.clip(((P-a) @ d)/(d @ d), 0, 1); return np.linalg.norm(P-a-t[..., None]*d, axis=-1) - (ra+(rb-ra)*t)
def rot(ax, deg):
    a = np.radians(deg); c, s = np.cos(a), np.sin(a); return {'x': np.array([[1, 0, 0], [0, c, -s], [0, s, c]]), 'y': np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]]), 'z': np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])}[ax]
class Loft:
    """s 方向 pchip × 角度方向 周期3次 の半径表"""
    def __init__(self, rows):
        s = np.array([r[0] for r in rows]); R = np.array([r[1:] for r in rows]); self.s0, self.s1 = s[0], s[-1]
        ss = np.linspace(s[0], s[-1], 220); M = PchipInterpolator(s, R)(ss); M = gaussian_filter(M, [5, 0], mode='nearest'); n = R.shape[1]; ph = np.linspace(0, 2*np.pi, 97)
        T = CubicSpline(np.linspace(0, 2*np.pi, n+1), np.concatenate([M, M[:, :1]], 1), axis=1, bc_type='periodic')(ph); self.f = RegularGridInterpolator((ss, ph), T)
    def __call__(self, s, lat, ant):
        rho = np.hypot(lat, ant); ph = np.mod(np.arctan2(lat, ant), 2*np.pi); sc = np.clip(s, self.s0, self.s1); r = self.f(np.stack([sc, ph], -1)); over = np.maximum(np.maximum(self.s0-s, s-self.s1), 0)
        d = rho - r; return np.where(over > 0, np.hypot(np.maximum(d, 0), over) + np.minimum(d, 0)*0, d)
sym = lambda y, f, fs, sd, bs, b: [y, f, fs, sd, bs, b, bs, sd, fs]
TORSO = Loft([sym(.885, .070, .080, .080, .092, .085), sym(.915, .090, .112, .122, .124, .108), sym(.95, .101, .136, .156, .152, .122), sym(.985, .104, .143, .166, .156, .122), sym(1.03, .100, .138, .160, .140, .104), sym(1.08, .098, .131, .148, .126, .092), sym(1.13, .098, .127, .139, .120, .088), sym(1.18, .100, .127, .137, .121, .089), sym(1.23, .105, .133, .142, .128, .094),
 sym(1.29, .112, .143, .152, .138, .102), sym(1.35, .118, .152, .163, .150, .112), sym(1.40, .119, .155, .170, .158, .120), sym(1.45, .108, .146, .168, .156, .122), sym(1.49, .086, .122, .152, .142, .116), sym(1.525, .062, .086, .114, .112, .100), sym(1.555, .046, .058, .074, .080, .082)])
THIGH = [[-.03, .074, .082, .080, .088, .098, .096, .080, .074], [.0, .078, .084, .082, .088, .098, .100, .088, .082], [.08, .087, .089, .080, .082, .090, .094, .091, .089], [.18, .088, .087, .075, .075, .081, .084, .080, .085], [.28, .079, .079, .067, .066, .069, .070, .066, .075], [.355, .064, .068, .057, .057, .057, .058, .061, .070], [.405, .054, .055, .051, .053, .050, .053, .056, .061], [.437, .053, .051, .050, .050, .046, .050, .052, .052]]
SHANK = [[.475, .047, .045, .047, .051, .050, .052, .050, .046], [.535, .041, .044, .050, .060, .064, .065, .055, .042], [.585, .038, .044, .050, .062, .068, .069, .057, .041], [.655, .034, .039, .044, .051, .058, .057, .048, .037], [.735, .030, .033, .036, .038, .040, .039, .037, .032], [.80, .028, .029, .032, .031, .033, .031, .032, .029], [.86, .029, .031, .036, .032, .038, .032, .036, .031], [.90, .032, .033, .036, .034, .040, .034, .036, .033]]
LEG = Loft(THIGH+SHANK)
ARM = Loft([[-.035, .040, .046, .048, .046, .042, .036, .032, .036], [.0, .050, .057, .060, .057, .051, .044, .040, .044], [.05, .055, .063, .064, .062, .056, .048, .044, .049], [.10, .053, .056, .056, .056, .055, .049, .044, .048], [.15, .054, .050, .046, .050, .056, .051, .044, .049], [.20, .053, .048, .042, .046, .053, .049, .042, .048], [.25, .046, .042, .040, .041, .044, .042, .040, .043], [.29, .039, .040, .041, .038, .037, .039, .042, .040], [.31, .037, .042, .043, .037, .035, .039, .044, .041],
 [.345, .041, .047, .048, .041, .036, .041, .045, .043], [.385, .042, .048, .047, .043, .038, .042, .044, .043], [.43, .039, .043, .041, .040, .037, .039, .039, .039], [.49, .033, .034, .032, .033, .033, .033, .030, .031], [.54, .029, .026, .022, .025, .028, .025, .021, .024], [.584, .029, .024, .019, .023, .028, .023, .019, .024], [.60, .029, .024, .018, .022, .028, .022, .018, .024]])
L2 = lambda s: (-1 if s == 'R' else 1)
def torso(P):
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; d = TORSO(y, np.abs(x), z); A = np.stack([np.abs(x), y, z], -1); y0 = J['pel'][1]
    d = smin(d, ell(A, (.074, 1.402, .088), (.076, .056, .037), rot('y', 24) @ rot('z', -14)), .016)      # 大胸筋
    d = smin(d, ell(A, (.125, 1.33, -.055), (.052, .115, .060), rot('z', -9)), .024)                      # 広背筋
    d = smin(d, ell(A, (.092, 1.435, -.098), (.060, .078, .031), rot('y', -16) @ rot('z', 10)), .015)       # 肩甲骨・棘下筋
    d = smin(d, cone(A, (.030, 1.585, -.035), (.150, 1.522, -.030), .036, .022), .040)                      # 僧帽筋上部
    d = smin(d, cone(A, (.022, 1.500, .062), (.160, 1.520, .010), .010, .011), .016)                        # 鎖骨
    d = smin(d, ell(A, (.036, 1.17, -.074), (.024, .17, .024)), .015)                                        # 脊柱起立筋
    d = smin(d, ell(A, (.078, .945, -.080), (.074, .078, .064), rot('z', 18)), .035)                      # 大殿筋
    d = smin(d, ell(A, (.034, 1.15, .088), (.033, .135, .022)), .012)                                       # 腹直筋
    d = smax(d, -cone(A, (0, 1.03, -.118), (0, 1.47, -.146), .017, .014), .018)                             # 脊柱溝
    d = smax(d, -cone(A, (0, 1.05, .124), (0, 1.40, .137), .014, .014), .012)                               # 白線・胸骨溝
    for yy in (1.10, 1.165, 1.23): d = smax(d, -cone(A, (0, yy, .125), (.05, yy+.004, .120), .0125, .009), .009)
    d = smin(d, cone(P, (0, 1.525, -.026), J['head']+np.array([0, .012, -.012]), .064, .056), .030)           # 頸部
    d = smin(d, cone(A, (.014, 1.505, .050), (.052, 1.635, -.018), .011, .015), .018)                       # 胸鎖乳突筋
    return d
def head(P):
    h = J['head']; A = np.stack([np.abs(P[..., 0]), P[..., 1], P[..., 2]], -1); d = ell(A, h+np.array([0, .091, -.004]), (.077, .094, .098))
    d = smin(d, ell(A, h+np.array([0, .040, .030]), (.062, .082, .068)), .030); d = smin(d, ell(A, h+np.array([0, -.022, .062]), (.030, .022, .028)), .034)  # 下顎
    d = smin(d, cone(A, h+np.array([.050, .004, .004]), h+np.array([.018, -.024, .062]), .013, .014), .022)
    d = smin(d, cone(A, h+np.array([0, .066, .094]), h+np.array([0, .030, .104]), .008, .011), .022)                                                             # 鼻梁のみ示唆
    d = smax(d, -ell(A, h+np.array([.034, .062, .108]), (.022, .013, .013)), .020); return d
def leg(P, s):
    q = local(P, 'th0'+s); x = q[..., 0]*L2(s); t = -q[..., 1]; z = q[..., 2]; d = LEG(t, x, z); A = np.stack([x, t, z], -1)
    d = smin(d, ell(A, (.012, .20, .058), (.030, .15, .032)), .014); d = smin(d, ell(A, (.046, .23, .038), (.025, .15, .033)), .011); d = smin(d, ell(A, (-.040, .345, .034), (.025, .055, .029)), .010)  # 大腿四頭筋
    d = smin(d, ell(A, (.026, .24, -.048), (.022, .15, .026)), .016); d = smin(d, ell(A, (-.026, .24, -.048), (.022, .15, .026)), .016)          # ハムストリングス
    d = smin(d, ell(A, (0, .437, .043), (.021, .026, .014)), .010)                                                                          # 膝蓋骨
    d = smin(d, ell(A, (-.024, .56, -.040), (.028, .085, .032)), .009); d = smin(d, ell(A, (.024, .55, -.036), (.025, .078, .031)), .009)       # 腓腹筋
    d = smin(d, cone(A, (0, .70, -.036), (0, .87, -.034), .012, .008), .012); return smin(d, cone(A, (-.006, .49, .030), (-.004, .78, .018), .012, .009), .010)
def arm(P, s):
    q = local(P, 'ua0'+s); x = q[..., 0]*L2(s); t = -q[..., 1]; z = q[..., 2]; d = ARM(t, x, z); A = np.stack([x, t, z], -1)
    d = smin(d, ell(A, (0, .172, .032), (.026, .068, .029)), .010)                                         # 上腕二頭筋
    d = smin(d, ell(A, (.016, .140, -.030), (.022, .080, .024)), .012); d = smin(d, ell(A, (-.018, .150, -.028), (.020, .085, .022)), .012)   # 上腕三頭筋
    d = smin(d, ell(A, (0, .310, -.026), (.012, .018, .012)), .010); return smin(d, ell(A, (.022, .372, .022), (.018, .062, .018)), .014)  # 肘頭・腕橈骨筋
def deltoid(P, s):  # 肩を覆う三角筋: 休止肢位の全体座標で配置
    sd = L2(s); c = J['sh'+s]; A = np.stack([(P[..., 0]-c[0])*sd, P[..., 1]-c[1], P[..., 2]-c[2]], -1); d = ell(A, (.030, .010, .004), (.084, .056, .067), rot('z', -18)); return smin(d, ell(A, (.045, -.004, -.026), (.070, .046, .040), rot('z', -18)), .02)
GROUPS = ['torso', 'head', 'armR', 'armL', 'legR', 'legL']
def fields(P):
    g = [torso(P), head(P)] + [smin(arm(P, s), deltoid(P, s), .025) for s in 'RL'] + [leg(P, s) for s in 'RL']; return np.stack(g, -1)
def body(P):
    g = fields(P); d = smin(g[..., 0], g[..., 1], .014); d = smin(smin(d, g[..., 2], .034), g[..., 3], .034); lg = smin(g[..., 4], g[..., 5], .006); return smin(d, lg, .030)
def chain(t, nodes):
    W = np.zeros(t.shape+(NB,)); ks = [n[0] for n in nodes]; i = np.clip(np.searchsorted(ks, t)-1, 0, len(ks)-2); a = np.array(ks)[i]; b = np.array(ks)[i+1]; u = np.clip((t-a)/(b-a), 0, 1); u = u*u*(3-2*u)*.5+u*.5
    ia = np.array([BI[n[1]] for n in nodes])[i]; ib = np.array([BI[n[1]] for n in nodes])[i+1]; r = np.arange(len(t)); np.add.at(W, (r, ia), 1-u); np.add.at(W, (r, ib), u); return W
def body_weights(P):
    g = fields(P); e = np.exp(-np.clip(g-g.min(-1, keepdims=True), 0, .5)/.016); e /= e.sum(-1, keepdims=True); x, y, z = P.T
    Wt = chain(y, [(1.0, 'pelvis'), (1.066, 'h_pl'), (1.145, 'lumbar'), (1.235, 'h_lt'), (1.315, 'thorax'), (1.49, 'thorax'), (1.545, 'h_tn'), (1.59, 'neck'), (1.625, 'h_nh'), (1.665, 'head')])
    for s in 'RL':
        X = x*L2(s); w = np.exp(-(((X-.115)/.062)**2 + ((y-1.45)/.085)**2 + ((z+.10)/.075)**2)) * .75 + np.exp(-(((X-.165)/.045)**2 + ((y-1.50)/.06)**2)) * .8; w = np.clip(w, 0, .9)*(X > 0); Wt *= 1-w[:, None]; Wt[:, BI['scap'+s]] += w
    W = Wt*e[:, :1]; W[:, BI['head']] += e[:, 1]
    for k, s in enumerate('RL'):
        t = -local(P, 'ua0'+s)[:, 1]; W += e[:, 2+k:3+k]*chain(t, [(-.045, 'scap'+s), (.012, 'h_sh'+s), (.07, 'ua0'+s), (.13, 'ua1'+s), (.215, 'ua2'+s), (.282, 'ua3'+s), (.31, 'h_el'+s), (.342, 'fa0'+s), (.445, 'fa1'+s), (.55, 'fa2'+s), (.584, 'h_wr'+s), (.612, 'hand'+s)])
        t = -local(P, 'th0'+s)[:, 1]; W += e[:, 4+k:5+k]*chain(t, [(-.075, 'pelvis'), (.0, 'h_hip'+s), (.075, 'th0'+s), (.24, 'th1'+s), (.392, 'th2'+s), (.437, 'h_kn'+s), (.482, 'sk'+s), (.835, 'sk'+s), (.886, 'h_an'+s), (.92, 'foot'+s)])
    return W
def mesh(f, lo, hi, h, sig=.5):
    ax = [np.arange(a, b+h, h) for a, b in zip(lo, hi)]; G = np.stack(np.meshgrid(*ax, indexing='ij'), -1).astype(np.float64); F = np.stack([f(G[i]) for i in range(len(ax[0]))]); F = gaussian_filter(F, sig) if sig else F
    v, t, _, _ = marching_cubes(F, 0, gradient_direction='ascent'); g = np.stack([map_coordinates(a, v.T, order=1) for a in np.gradient(F)], -1); n = g/np.linalg.norm(g, axis=1, keepdims=True); V = v*h+np.array(lo)
    a, b, c = V[t[:, 0]], V[t[:, 1]], V[t[:, 2]]; fn = np.cross(b-a, c-a); flip = (fn*n[t[:, 0]]).sum(1) < 0; t = t.copy(); t[flip] = t[flip][:, ::-1]; 
    # 微小な孤立成分を除去
    from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
    m = coo_matrix((np.ones(len(t)*2), (np.r_[t[:, 0], t[:, 1]], np.r_[t[:, 1], t[:, 2]])), shape=(len(V),)*2); _, lab = connected_components(m, directed=False); cnt = np.bincount(lab); keep = cnt[lab] > .02*len(V)
    idx = np.cumsum(keep)-1; t = idx[t[keep[t].all(1)]]; V, n = V[keep], n[keep]; ao = np.zeros(len(V))  # SDF 由来の環境遮蔽
    for hh, w in ((.007, .3), (.016, .35), (.034, .35)): ao += w*np.clip((hh-f(V+n*hh))/hh, 0, 1)
    mesh.ao = np.clip(ao, 0, 1); return V, n, t
def pack(name, V, N, T, W, **attr):
    o = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, o, 1); w /= w.sum(1, keepdims=True); np.savez(f'{OUT}/{name}.npz', V=V, N=N, T=T, I=o.astype(np.uint8), W=w, AO=mesh.ao, **attr); print(name, len(V), 'v', len(T), 't')
# 関節帯: (関節ID, 軸座標からの符号付き距離/半幅)
JID = {n: i for i, n in enumerate(['hipR', 'knR', 'anR', 'hipL', 'knL', 'anL', 'pelvis', 'thx', 'shR', 'scR', 'elR', 'wrR', 'shL', 'elL', 'neck'])}
def bands(P):
    g = fields(P); own = g.argmin(1); n = len(P); d = np.full(n, 9.); jid = np.zeros(n)
    def put(mask, val, i): m = mask & (np.abs(val) < d); d[m] = np.abs(val)[m]; jid[m] = JID[i]
    for k, s in enumerate('RL'):
        A = own == 2+k; t = -local(P, 'ua0'+s)[:, 1]; put(A, (t-.31)/.021, 'el'+s); s == 'R' and put(A, (t-.578)/.012, 'wrR'); put(A, (t-.075-.0*t)/.009, 'sh'+s)
        A = own == 4+k; t = -local(P, 'th0'+s)[:, 1]; put(A, (t-.437)/.030, 'kn'+s); put(A, (t-.850)/.014, 'an'+s)
        q = local(P, 'th0'+s); hipb = (P[:, 1]-(J['pel'][1]-.020+.62*(np.abs(P[:, 0])-.09)))/.007; put((np.sign(P[:, 0]) == L2(s)) & (P[:, 1] < 1.03), hipb, 'hip'+s)
    put(own < 2, (P[:, 1]-1.052)/.016, 'pelvis'); put(own == 0, (P[:, 1]-1.262+.25*np.abs(P[:, 0])*0)/.006, 'thx'); put((own == 0) & (np.abs(P[:, 0]) < .088), (P[:, 1]-1.566+.30*(P[:, 2]+.02))/.0085, 'neck'); return d, jid
if __name__ == '__main__':
    for nm, h in (('body', .0072), ('bodyLo', .0165)):
        V, N, T = mesh(body, (-.80, .03, -.20), (.80, 1.85, .22), h, .6 if h < .01 else .3)
        ank = lambda s: -local(V, 'th0'+s)[:, 1]
        W = body_weights(V); d, j = bands(V); own = fields(V).argmin(1); low = np.where(own >= 4, 1, np.where(own == 0, np.clip((1.052-V[:, 1])/.02, -1, 1), -1)); pack(nm, V, N, T, W, band=d, jid=j, low=low)
