// 「問いの価値〜他人への問いで人間関係を構築する」 4:3 deck
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");

const OUT = process.argv[2] || "deck.pptx";
const FONT = "Meiryo";
const INK = "1E2235", CORAL = "E4572E", TEAL = "23867B", SUN = "F2C14E",
  MUTE = "5B6075", TINT = "FCEDE8", GRAY = "F2F3F6", TEALT = "E3F2F0", WHITE = "FFFFFF";

const pres = new pptxgen();
pres.defineLayout({ name: "STD4x3", width: 10, height: 7.5 });
pres.layout = "STD4x3";
pres.title = "問いの価値〜他人への問いで人間関係を構築する";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };
const S = pres.shapes;

pres.defineSlideMaster({
  title: "CONTENT", background: { color: WHITE },
  slideNumber: { x: 9.0, y: 7.0, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: MUTE, align: "right" },
});
pres.defineSlideMaster({
  title: "DARK", background: { color: INK },
  slideNumber: { x: 9.0, y: 7.0, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: "9AA0B8", align: "right" },
});

async function icon(name, color, size = 256) {
  const C = fa[name];
  if (!C) throw new Error("icon missing: " + name);
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(C, { color: "#" + color, size: String(size) }));
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + buf.toString("base64");
}

const T = (o) => Object.assign({ fontFace: FONT, isTextBox: true, valign: "top", margin: 0 }, o);

let section = "";
function sec(title) { section = title; pres.addSection({ title }); }

// content slide frame: Q-circle motif + title + footer source
function content(title, src) {
  const s = pres.addSlide({ masterName: "CONTENT", sectionTitle: section });
  s.addShape(S.OVAL, { x: 0.5, y: 0.42, w: 0.5, h: 0.5, fill: { color: CORAL }, line: { color: CORAL }, objectName: "motif" });
  s.addText("Q", T({ x: 0.5, y: 0.42, w: 0.5, h: 0.5, fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle" }));
  s.addText(title, T({ x: 1.2, y: 0.32, w: 8.3, h: 0.7, fontSize: 26, bold: true, color: INK, valign: "middle", fit: "none" }));
  if (src) s.addText(src, T({ x: 0.5, y: 6.72, w: 8.3, h: 0.6, fontSize: 10, color: MUTE, valign: "bottom" }));
  return s;
}

function card(s, x, y, w, h, fill) {
  s.addShape(S.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.12 });
}

async function main() {
  // ---------- 1 Title ----------
  sec("導入");
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  s.addShape(S.OVAL, { x: 6.6, y: 0.9, w: 2.8, h: 2.8, fill: { color: CORAL }, line: { color: CORAL } });
  s.addText("?", T({ x: 6.6, y: 0.9, w: 2.8, h: 2.8, fontSize: 120, bold: true, color: WHITE, align: "center", valign: "middle" }));
  s.addShape(S.OVAL, { x: 6.1, y: 3.0, w: 0.8, h: 0.8, fill: { color: SUN }, line: { color: SUN } });
  s.addText("問いの価値", T({ x: 0.7, y: 3.0, w: 6.0, h: 1.0, fontSize: 48, bold: true, color: WHITE }));
  s.addText("他人への問いで人間関係を構築する", T({ x: 0.7, y: 4.1, w: 8.6, h: 0.7, fontSize: 26, color: SUN }));
  s.addText("AIを「しつける」問い力を、人とのつながりに生かす", T({ x: 0.7, y: 5.0, w: 8.6, h: 0.5, fontSize: 16, color: "C9CDE0" }));
  s.addText("発表者：＿＿＿＿＿＿　｜　＿＿年＿＿月＿＿日", T({ x: 0.7, y: 6.3, w: 8.0, h: 0.4, fontSize: 14, color: "9AA0B8" }));
  s.addNotes("タイトル。今日は『問い』を、AIを使いこなす技術としてだけでなく、人との関係をつくる技術として考えます。（約30分）");

  // ---------- 2 Opening question ----------
  s = content("最初に、ひとつ問いかけます", null);
  card(s, 0.9, 1.6, 8.2, 2.3, TINT);
  s.addText("最近、誰かに「いい質問だね」と言われたのは\nいつですか？", T({ x: 1.3, y: 1.9, w: 7.4, h: 1.4, fontSize: 26, bold: true, color: INK, valign: "middle" }));
  s.addText("—— では、あなたが誰かに「いい質問」をしたのは？", T({ x: 1.3, y: 3.25, w: 7.4, h: 0.5, fontSize: 16, color: CORAL }));
  s.addImage({ data: await icon("FaComments", TEAL), x: 0.9, y: 4.5, w: 0.8, h: 0.8 });
  s.addText([
    { text: "今日のゴール", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "「問い」が答えを引き出すだけでなく、人との関係そのものを育てることを知り、明日から使える問い方を1つ持って帰る。" },
  ], T({ x: 1.9, y: 4.45, w: 7.2, h: 1.4, fontSize: 16, color: INK, paraSpaceAfter: 4 }));
  s.addNotes("30秒ほど考えてもらう。隣の人と一言共有してもよい。");

  // ---------- 3 Agenda ----------
  s = content("今日の流れ", null);
  const agenda = [
    ["1", "AIは「問い」で変わる", "『東大式 問い力 AIのしつけ方』から", "FaRobot"],
    ["2", "問いが人間関係をつくる科学", "心理学・組織論の研究から", "FaFlask"],
    ["3", "関係を深める問いの技術", "AIの問い方を、人への問い方へ", "FaKey"],
    ["4", "やってみる・まとめ", "ペアワークと明日からの3つ", "FaPersonRunning"],
  ];
  for (let i = 0; i < agenda.length; i++) {
    const y = 1.45 + i * 1.3;
    card(s, 0.9, y, 8.2, 1.05, i % 2 ? GRAY : TINT);
    s.addShape(S.OVAL, { x: 1.15, y: y + 0.2, w: 0.65, h: 0.65, fill: { color: i % 2 ? TEAL : CORAL }, line: { color: i % 2 ? TEAL : CORAL } });
    s.addText(agenda[i][0], T({ x: 1.15, y: y + 0.2, w: 0.65, h: 0.65, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" }));
    s.addText(agenda[i][1], T({ x: 2.1, y: y + 0.14, w: 5.8, h: 0.45, fontSize: 20, bold: true, color: INK }));
    s.addText(agenda[i][2], T({ x: 2.1, y: y + 0.58, w: 5.8, h: 0.35, fontSize: 14, color: MUTE }));
    s.addImage({ data: await icon(agenda[i][3], i % 2 ? TEAL : CORAL), x: 8.2, y: y + 0.25, w: 0.55, h: 0.55 });
  }

  // ---------- section divider helper ----------
  async function divider(no, title, sub, iconName) {
    const d = pres.addSlide({ masterName: "DARK", sectionTitle: section });
    d.addText(`PART ${no}`, T({ x: 0.8, y: 2.3, w: 5, h: 0.5, fontSize: 18, bold: true, color: SUN, charSpacing: 4 }));
    d.addText(title, T({ x: 0.8, y: 2.9, w: 6.2, h: 1.6, fontSize: 36, bold: true, color: WHITE }));
    d.addText(sub, T({ x: 0.8, y: 4.6, w: 6.2, h: 0.8, fontSize: 16, color: "C9CDE0" }));
    d.addShape(S.OVAL, { x: 7.0, y: 2.4, w: 2.2, h: 2.2, fill: { color: CORAL }, line: { color: CORAL } });
    d.addImage({ data: await icon(iconName, WHITE), x: 7.6, y: 3.0, w: 1.0, h: 1.0 });
    return d;
  }

  // ================= PART 1 =================
  sec("第1部 AIは問いで変わる");
  await divider(1, "AIは「問い」で\n変わる", "答えが安くなった時代に、価値を持つのは何か", "FaRobot");

  // ---------- 5 答えは安くなった ----------
  s = content("答えは「安く」なった", "出典：西岡壱誠「『和訳して』で思考停止する子、AI使って爆伸びする子の差」東洋経済オンライン（2026年12月15日閲覧）");
  s.addText("約8割", T({ x: 0.8, y: 1.5, w: 4.0, h: 1.3, fontSize: 66, bold: true, color: CORAL }));
  s.addText("の東大生が生成AIを使っている\n（西岡氏の記事で紹介された東大生の利用状況）", T({ x: 0.8, y: 2.8, w: 4.2, h: 0.9, fontSize: 14, color: INK }));
  card(s, 5.3, 1.5, 3.9, 2.3, GRAY);
  s.addText([
    { text: "同じAIを使っても…", options: { bold: true, color: INK, breakLine: true } },
    { text: "答えをもらって終わる人", options: { bullet: true, breakLine: true } },
    { text: "対話で思考を深める人", options: { bullet: true, breakLine: true } },
    { text: "→ 学びに差が生まれる", options: { bold: true, color: CORAL } },
  ], T({ x: 5.55, y: 1.7, w: 3.5, h: 2.0, fontSize: 15, color: INK, paraSpaceAfter: 6 }));
  card(s, 0.8, 4.2, 8.4, 1.5, TINT);
  s.addText([
    { text: "差を生むのは「何を、どう問うか」", options: { bold: true, fontSize: 20, color: INK, breakLine: true } },
    { text: "答えを出す力はAIが肩代わりできる。でも、問いを立てる力は人に残る。", options: { fontSize: 15, color: INK } },
  ], T({ x: 1.1, y: 4.38, w: 7.9, h: 1.2, paraSpaceAfter: 6 }));
  s.addText("※記事自身も「AIを使えば成績が伸びる」と実証されたわけではない、と注意しています。", T({ x: 0.8, y: 5.9, w: 8.4, h: 0.4, fontSize: 12, color: MUTE, italic: true }));
  s.addNotes("数字は記事タイトル・本文で紹介された東大生の利用状況。因果関係ではない点を一言添える。");

  // ---------- 6 本の紹介 ----------
  s = content("今日の中心となる本", "出典：西岡壱誠（2026）『東大式 問い力 AIのしつけ方』徳間書店（出版社の内容紹介・書店掲載の目次による）");
  card(s, 0.8, 1.4, 2.9, 4.0, INK);
  s.addText("東大式\n問い力", T({ x: 1.0, y: 1.8, w: 2.5, h: 1.6, fontSize: 30, bold: true, color: WHITE, align: "center" }));
  s.addText("AIのしつけ方", T({ x: 1.0, y: 3.4, w: 2.5, h: 0.5, fontSize: 18, color: SUN, align: "center" }));
  s.addText("西岡壱誠 著\n徳間書店 2026年", T({ x: 1.0, y: 4.4, w: 2.5, h: 0.8, fontSize: 13, color: "C9CDE0", align: "center" }));
  s.addText("本の主張（出版社の紹介より）", T({ x: 4.1, y: 1.4, w: 5.1, h: 0.4, fontSize: 15, bold: true, color: CORAL }));
  s.addText("AIは優秀。でも、AIから良い答えを引き出すには、人間が優れた「問い」を立てることが欠かせない。", T({ x: 4.1, y: 1.85, w: 5.1, h: 1.0, fontSize: 16, color: INK }));
  s.addText("目次の流れ", T({ x: 4.1, y: 3.0, w: 5.1, h: 0.4, fontSize: 15, bold: true, color: TEAL }));
  s.addText([
    { text: "序章　AIを使いこなせる人が生き残る", options: { breakLine: true } },
    { text: "第1章　AI時代に必要な「問いの力」", options: { breakLine: true } },
    { text: "第2章　大きな問いと小さな問い", options: { breakLine: true } },
    { text: "第3章　問いを分解してAIをしつける", options: { breakLine: true } },
    { text: "第4章　脳を鍛え、AIを相棒に育てる" },
  ], T({ x: 4.1, y: 3.45, w: 5.1, h: 2.0, fontSize: 14, color: INK, paraSpaceAfter: 5 }));
  s.addText("著者：偏差値35から2浪で東大合格。『ドラゴン桜2』の編集、ドラマ「ドラゴン桜」の脚本監修。", T({ x: 0.8, y: 5.65, w: 8.4, h: 0.6, fontSize: 12, color: MUTE }));
  s.addNotes("章タイトルは書店掲載の目次を要約したもの。正確な表記は書籍で確認のこと。");

  // ---------- 7 悪い問い vs 良い問い ----------
  s = content("同じAIでも、問い方で答えが変わる", "出典：西岡壱誠「東大生は生成AIに『答えを教えて』と言わない。では何を聞く？考える力を伸ばす『すごい質問』」ダイヤモンド・オンライン（2026年12月15日閲覧）");
  card(s, 0.8, 1.45, 4.0, 3.5, GRAY);
  card(s, 5.2, 1.45, 4.0, 3.5, TEALT);
  s.addText("ざっくりした問い", T({ x: 1.05, y: 1.65, w: 3.5, h: 0.4, fontSize: 16, bold: true, color: MUTE }));
  s.addText("「相対性理論を\n説明して」", T({ x: 1.05, y: 2.15, w: 3.5, h: 1.0, fontSize: 20, bold: true, color: INK }));
  s.addText("→ 教科書的で、自分に合っているかわからない答え", T({ x: 1.05, y: 3.5, w: 3.5, h: 1.2, fontSize: 14, color: MUTE }));
  s.addText("条件を伝えた問い", T({ x: 5.45, y: 1.65, w: 3.5, h: 0.4, fontSize: 16, bold: true, color: TEAL }));
  s.addText("「高校生にもわかるように、身近なたとえを使って説明して」", T({ x: 5.45, y: 2.15, w: 3.5, h: 1.3, fontSize: 18, bold: true, color: INK }));
  s.addText("→ 自分の理解レベルに合った答え", T({ x: 5.45, y: 3.6, w: 3.5, h: 1.0, fontSize: 14, color: TEAL }));
  s.addText("ポイント：答えの質は、問いに込めた「相手への情報」と「目的」で決まる。", T({ x: 0.8, y: 5.3, w: 8.4, h: 0.6, fontSize: 16, bold: true, color: CORAL }));
  s.addNotes("記事では、条件を指定して質問した方が分かりやすい回答が得られる例として相対性理論が挙げられている。右の問いの文面は発表用に作った例。");

  // ---------- 8 大きな問い・小さな問い ----------
  s = content("大きな問いを、小さな問いに分ける", "出典：西岡壱誠（2026）『東大式 問い力 AIのしつけ方』徳間書店 第2章・第3章のテーマをもとに、発表者が例を作成");
  card(s, 2.6, 1.4, 4.8, 1.0, INK);
  s.addText("大きな問い：「どうすれば人と仲良くなれる？」", T({ x: 2.7, y: 1.4, w: 4.6, h: 1.0, fontSize: 15, bold: true, color: WHITE, align: "center", valign: "middle" }));
  const small = ["初対面で何を話す？", "相手の好きなことは何？", "どう聞けば話が広がる？"];
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.9;
    const tx = x + 1.25;
    s.addShape(S.LINE, { x: Math.min(5.0, tx), y: 2.4, w: Math.max(Math.abs(tx - 5.0), 0.01), h: 0.8, line: { color: MUTE, width: 1.5 }, flipH: tx < 5.0 });
    card(s, x, 3.2, 2.5, 1.0, TINT);
    s.addText(small[i], T({ x: x + 0.1, y: 3.2, w: 2.3, h: 1.0, fontSize: 14, bold: true, color: INK, align: "center", valign: "middle" }));
  }
  s.addText([
    { text: "大きな問いは、そのままだと答えがぼやける。", options: { bullet: true, breakLine: true } },
    { text: "小さく分けると、一つずつ具体的に答えられる。", options: { bullet: true, breakLine: true } },
    { text: "AIへの問いも、人への問いも、この「分解」が出発点。", options: { bullet: true, bold: true, color: CORAL } },
  ], T({ x: 0.8, y: 4.6, w: 8.4, h: 1.6, fontSize: 16, color: INK, paraSpaceAfter: 6 }));
  s.addNotes("本の第2章・第3章のテーマ（大きな問い・小さな問い、問いの分解）を、人間関係の例に置き換えて示す。例は発表者作成。");

  // ---------- 9 しつける：対話で育てる ----------
  s = content("「しつける」＝問いを重ねて育てる", "出典：西岡壱誠（2026）前掲書 第3章のテーマ／同「東大生は生成AIに『答えを教えて』と言わない…」ダイヤモンド・オンライン");
  const steps = [
    ["1", "目的と条件を伝える", "誰のため・何のための答えか"],
    ["2", "ヒントだけもらう", "答えではなく最初の一歩を聞く"],
    ["3", "自分で考える", "もらったヒントで進めてみる"],
    ["4", "次の問いを重ねる", "ずれていたら問いで修正する"],
  ];
  for (let i = 0; i < 4; i++) {
    const y = 1.4 + i * 1.12;
    s.addShape(S.OVAL, { x: 0.9, y: y + 0.1, w: 0.7, h: 0.7, fill: { color: CORAL }, line: { color: CORAL } });
    s.addText(steps[i][0], T({ x: 0.9, y: y + 0.1, w: 0.7, h: 0.7, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle" }));
    s.addText(steps[i][1], T({ x: 1.85, y: y + 0.08, w: 3.4, h: 0.45, fontSize: 18, bold: true, color: INK }));
    s.addText(steps[i][2], T({ x: 1.85, y: y + 0.5, w: 3.4, h: 0.4, fontSize: 14, color: MUTE }));
  }
  card(s, 5.6, 1.5, 3.6, 4.2, TEALT);
  s.addImage({ data: await icon("FaArrowsRotate", TEAL), x: 7.0, y: 1.8, w: 0.8, h: 0.8 });
  s.addText("一発で完璧な答えを\n求めない", T({ x: 5.85, y: 2.8, w: 3.1, h: 0.9, fontSize: 18, bold: true, color: TEAL, align: "center" }));
  s.addText("問いを重ねるうちに、AIは「自分に合った相棒」になっていく。これが本の言う「しつけ」のイメージ。", T({ x: 5.85, y: 3.75, w: 3.1, h: 1.8, fontSize: 14, color: INK }));
  s.addNotes("ステップの整理は発表者による要約。『ヒントだけ求め、自分で考え、次のヒントをもらう』流れはダイヤモンド・オンラインの記事で示されている。");

  // ---------- 10 AIは肯定しがち ----------
  s = content("あえて「反論して」と問う", "出典：西岡壱誠「東大生は生成AIに『当たり障りのない答え』を言わせない！『自分の弱点』をあぶり出す質問とは？」ダイヤモンド・オンライン（2026年12月15日閲覧）");
  s.addImage({ data: await icon("FaThumbsUp", MUTE), x: 0.9, y: 1.6, w: 0.9, h: 0.9 });
  s.addText("AIは、使う人を肯定する答えを返しやすい", T({ x: 2.0, y: 1.6, w: 7.2, h: 0.9, fontSize: 18, bold: true, color: INK, valign: "middle" }));
  s.addShape(S.DOWN_ARROW, { x: 4.6, y: 2.7, w: 0.8, h: 0.6, fill: { color: SUN }, line: { color: SUN } });
  card(s, 0.8, 3.5, 8.4, 1.4, TINT);
  s.addText("「この意見の弱点はどこ？反対の立場から反論して」", T({ x: 1.1, y: 3.5, w: 7.8, h: 1.4, fontSize: 20, bold: true, color: CORAL, valign: "middle", align: "center" }));
  s.addText("問い方しだいで、相手から引き出せるもの（心地よい同意か、新しい視点か）が変わる。\n→ これは人との会話でも同じでは？", T({ x: 0.8, y: 5.15, w: 8.4, h: 1.0, fontSize: 16, color: INK }));

  // ---------- 11 bridge ----------
  s = content("AIへの問いと、人への問い", "AIの部分は西岡（2026）および同氏の記事をもとに、人の部分は第2部で紹介する研究をもとに、発表者が整理");
  card(s, 0.8, 1.45, 4.0, 3.2, GRAY);
  card(s, 5.2, 1.45, 4.0, 3.2, TINT);
  s.addImage({ data: await icon("FaRobot", MUTE), x: 2.45, y: 1.65, w: 0.7, h: 0.7 });
  s.addImage({ data: await icon("FaUserGroup", CORAL), x: 6.85, y: 1.65, w: 0.7, h: 0.7 });
  s.addText("AIに問う", T({ x: 1.0, y: 2.45, w: 3.6, h: 0.45, fontSize: 18, bold: true, color: INK, align: "center" }));
  s.addText("人に問う", T({ x: 5.4, y: 2.45, w: 3.6, h: 0.45, fontSize: 18, bold: true, color: CORAL, align: "center" }));
  s.addText([
    { text: "問いの質で答えの質が変わる", options: { bullet: true, breakLine: true } },
    { text: "何度でも聞き直せる", options: { bullet: true, breakLine: true } },
    { text: "得られるのは「情報」", options: { bullet: true } },
  ], T({ x: 1.05, y: 3.0, w: 3.6, h: 1.5, fontSize: 14, color: INK, paraSpaceAfter: 4 }));
  s.addText([
    { text: "問いの質で会話の質が変わる", options: { bullet: true, breakLine: true } },
    { text: "問いは相手の心に残る", options: { bullet: true, breakLine: true } },
    { text: "得られるのは「関係」", options: { bullet: true } },
  ], T({ x: 5.45, y: 3.0, w: 3.6, h: 1.5, fontSize: 14, color: INK, paraSpaceAfter: 4 }));
  card(s, 0.8, 4.95, 8.4, 1.1, INK);
  s.addText("AIは問いで「答え」が変わる。人は問いで「関係」が変わる。", T({ x: 0.9, y: 4.95, w: 8.2, h: 1.1, fontSize: 19, bold: true, color: WHITE, align: "center", valign: "middle" }));
  s.addNotes("第1部のまとめと第2部への橋渡し。ここからは、問いが人間関係に効くという研究を見ていく。");

  // ================= PART 2 =================
  sec("第2部 問いが関係をつくる科学");
  await divider(2, "問いが人間関係を\nつくる科学", "「質問する人は好かれる」は本当か？", "FaFlask");

  // ---------- 13 Huang ----------
  s = content("質問する人は、好かれる", "出典：Huang, K., Yeomans, M., Brooks, A. W., Minson, J., & Gino, F. (2017). Journal of Personality and Social Psychology, 113(3), 430–452.");
  s.addText("ハーバード大学の研究チームによる3つの研究", T({ x: 0.8, y: 1.3, w: 8.4, h: 0.4, fontSize: 15, color: MUTE }));
  const huang = [
    ["FaKeyboard", "オンラインの会話実験", "「質問を多くする」よう指示された人は、会話相手からより好かれた"],
    ["FaHeart", "スピードデート", "フォローアップ質問の多い人ほど、相手から「また会いたい」と言われやすかった"],
  ];
  for (let i = 0; i < 2; i++) {
    const y = 1.85 + i * 1.6;
    card(s, 0.8, y, 8.4, 1.35, i ? TINT : GRAY);
    s.addShape(S.OVAL, { x: 1.05, y: y + 0.3, w: 0.75, h: 0.75, fill: { color: i ? CORAL : TEAL }, line: { color: i ? CORAL : TEAL } });
    s.addImage({ data: await icon(huang[i][0], WHITE), x: 1.25, y: y + 0.5, w: 0.35, h: 0.35 });
    s.addText(huang[i][1], T({ x: 2.05, y: y + 0.15, w: 6.9, h: 0.4, fontSize: 17, bold: true, color: INK }));
    s.addText(huang[i][2], T({ x: 2.05, y: y + 0.58, w: 6.9, h: 0.7, fontSize: 15, color: INK }));
  }
  s.addText([
    { text: "でも…", options: { bold: true, color: CORAL } },
    { text: "　人は「質問すると好かれる」ことを予想していなかった。質問の力は過小評価されている。" },
  ], T({ x: 0.8, y: 5.25, w: 8.4, h: 0.9, fontSize: 16, color: INK }));
  s.addNotes("要旨：3つの研究で、質問の多い人、特にフォローアップ質問の多い人ほど会話相手に好かれた。スピードデートでは、フォローアップ質問の多い人ほど2回目のデートの同意を得やすかった。また人々は質問が好感を高めることを予想していなかった。（2025年に同論文の訂正が公表されている）");

  // ---------- 14 フォローアップ ----------
  s = content("効くのは「フォローアップ質問」", "出典：Huang et al. (2017) 前掲。質問の分類と会話例は同論文の分類をもとに発表者が作成");
  s.addText("相手：「週末、初めてキャンプに行ったんだ」", T({ x: 0.8, y: 1.35, w: 8.4, h: 0.5, fontSize: 17, bold: true, color: INK }));
  const qs = [
    ["話題を変える", "「へえ。ところで来週のテストさ…」", GRAY, MUTE],
    ["自分の話にすり替える", "「キャンプなら私も去年行ったよ！」", GRAY, MUTE],
    ["フォローアップ質問", "「初めてどうだった？何がいちばん楽しかった？」", TEALT, TEAL],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 2.05 + i * 1.12;
    card(s, 0.8, y, 8.4, 0.95, qs[i][2]);
    s.addText(qs[i][0], T({ x: 1.05, y: y, w: 2.6, h: 0.95, fontSize: 15, bold: true, color: qs[i][3], valign: "middle" }));
    s.addText(qs[i][1], T({ x: 3.7, y: y, w: 5.3, h: 0.95, fontSize: 16, color: INK, valign: "middle", bold: i === 2 }));
  }
  s.addText("フォローアップ質問＝相手の話を受けて、さらに掘り下げる質問。「ちゃんと聞いている」ことが伝わる。", T({ x: 0.8, y: 5.5, w: 8.4, h: 0.8, fontSize: 16, color: CORAL, bold: true }));

  // ---------- 15 応答性 ----------
  s = content("なぜ効く？　カギは「応答性」", "出典：Huang et al. (2017) 前掲／Reis, H. T., & Shaver, P. (1988). Intimacy as an interpersonal process. In S. Duck (Ed.), Handbook of personal relationships (pp. 367–389). Wiley.");
  s.addText("質問を多くする人は、相手から「応答性が高い」と感じられ、それが好感につながっていた。", T({ x: 0.8, y: 1.35, w: 8.4, h: 0.8, fontSize: 16, color: INK }));
  const resp = [["FaEarListen", "聞いてくれた"], ["FaLightbulb", "わかってくれた"], ["FaHandshake", "認めてくれた"], ["FaHeart", "大切にしてくれた"]];
  for (let i = 0; i < 4; i++) {
    const x = 0.8 + i * 2.15;
    card(s, x, 2.35, 1.95, 2.3, i % 2 ? TINT : TEALT);
    s.addShape(S.OVAL, { x: x + 0.55, y: 2.6, w: 0.85, h: 0.85, fill: { color: i % 2 ? CORAL : TEAL }, line: { color: i % 2 ? CORAL : TEAL } });
    s.addImage({ data: await icon(resp[i][0], WHITE), x: x + 0.77, y: 2.82, w: 0.41, h: 0.41 });
    s.addText(resp[i][1], T({ x: x + 0.05, y: 3.65, w: 1.85, h: 0.8, fontSize: 15, bold: true, color: INK, align: "center", valign: "middle" }));
  }
  card(s, 0.8, 4.95, 8.4, 1.2, INK);
  s.addText("良い問いは「あなたに関心があります」というメッセージになる", T({ x: 1.0, y: 4.95, w: 8.0, h: 1.2, fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle" }));
  s.addNotes("応答性（responsiveness）＝傾聴・理解・承認・思いやり。Reis & Shaverの親密さのプロセスモデルで中心となる概念。");

  // ---------- 16 Kardas ----------
  s = content("深い問いは、思ったより歓迎される", "出典：Kardas, M., Kumar, A., & Epley, N. (2022). Overly shallow?: Miscalibrated expectations create a barrier to deeper conversation. Journal of Personality and Social Psychology, 122(3), 367–398.");
  card(s, 0.8, 1.45, 4.0, 3.0, GRAY);
  card(s, 5.2, 1.45, 4.0, 3.0, TEALT);
  s.addText("話す前の予想", T({ x: 1.0, y: 1.65, w: 3.6, h: 0.4, fontSize: 16, bold: true, color: MUTE, align: "center" }));
  s.addText("話した後の実際", T({ x: 5.4, y: 1.65, w: 3.6, h: 0.4, fontSize: 16, bold: true, color: TEAL, align: "center" }));
  s.addText([
    { text: "深い話は気まずそう", options: { bullet: true, breakLine: true } },
    { text: "相手は自分の話に興味がなさそう", options: { bullet: true } },
  ], T({ x: 1.1, y: 2.25, w: 3.5, h: 2.0, fontSize: 15, color: INK, paraSpaceAfter: 8 }));
  s.addText([
    { text: "予想より気まずくなかった", options: { bullet: true, breakLine: true } },
    { text: "予想よりつながりと幸福感を感じた", options: { bullet: true, breakLine: true } },
    { text: "相手の関心は予想以上だった", options: { bullet: true } },
  ], T({ x: 5.5, y: 2.25, w: 3.5, h: 2.0, fontSize: 15, color: INK, paraSpaceAfter: 8 }));
  s.addShape(S.RIGHT_ARROW, { x: 4.75, y: 2.75, w: 0.5, h: 0.45, fill: { color: SUN }, line: { color: SUN } });
  s.addText("見知らぬ人どうしの会話実験を、何度も繰り返して確かめられた結果", T({ x: 0.8, y: 4.65, w: 8.4, h: 0.45, fontSize: 13, color: MUTE }));
  s.addText("「こんなこと聞いたら引かれるかも」は、多くの場合、思い込み。", T({ x: 0.8, y: 5.2, w: 8.4, h: 0.8, fontSize: 18, bold: true, color: CORAL }));

  // ---------- 17 36の質問 ----------
  s = content("段階的な問いが親密さを育てる", "出典：Aron, A., Melinat, E., Aron, E. N., Vallone, R. D., & Bator, R. J. (1997). The experimental generation of interpersonal closeness. Personality and Social Psychology Bulletin, 23(4), 363–377.");
  s.addText("初対面の2人が、少しずつ深まる36の質問に交互に答える実験 → 世間話だけのペアより、親密さが高まった", T({ x: 0.8, y: 1.3, w: 8.4, h: 0.9, fontSize: 16, color: INK }));
  const lv = [
    ["セット1", "浅い", "「世界中の誰でも夕食に招けるなら、誰を招く？」", 2.6, TEALT, TEAL],
    ["セット2", "中くらい", "自分の価値観や大切な思い出についての問い", 3.6, TINT, CORAL],
    ["セット3", "深い", "相手への気持ちや、弱さを打ち明ける問い", 4.6, "F9DDD3", CORAL],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.85, w = 2.6, h = 1.2 + i * 0.55, y = 5.15 - h;
    card(s, x, y, w, h, lv[i][4]);
    s.addText(`${lv[i][0]}（${lv[i][1]}）`, T({ x: x + 0.15, y: y + 0.12, w: w - 0.3, h: 0.4, fontSize: 14, bold: true, color: lv[i][5] }));
    s.addText(lv[i][2], T({ x: x + 0.15, y: y + 0.55, w: w - 0.3, h: h - 0.6, fontSize: 13, color: INK }));
  }
  s.addText("ポイント：いきなり深くではなく、少しずつ・お互いに。", T({ x: 0.8, y: 5.45, w: 8.4, h: 0.6, fontSize: 18, bold: true, color: CORAL }));
  s.addNotes("セット1の質問例は原論文の最初の質問の日本語訳。セット2・3の説明は発表者による要約。");

  // ---------- 18 自己開示 ----------
  s = content("問いは「自己開示」の扉を開く", "出典：Altman, I., & Taylor, D. A. (1973). Social penetration. Holt, Rinehart & Winston.／Collins, N. L., & Miller, L. C. (1994). Psychological Bulletin, 116(3), 457–475.");
  const rings = [[3.6, "E9EEF0"], [2.7, TEALT], [1.8, TINT], [0.9, CORAL]];
  for (const [d, c] of rings) s.addShape(S.OVAL, { x: 2.5 - d / 2, y: 3.6 - d / 2, w: d, h: d, fill: { color: c }, line: { color: WHITE, width: 1.5 } });
  s.addText("趣味・出身", T({ x: 1.0, y: 1.95, w: 3.0, h: 0.3, fontSize: 11, color: MUTE, align: "center" }));
  s.addText("好み・意見", T({ x: 1.0, y: 2.45, w: 3.0, h: 0.3, fontSize: 11, color: TEAL, align: "center" }));
  s.addText("価値観・夢", T({ x: 1.0, y: 2.9, w: 3.0, h: 0.3, fontSize: 11, color: CORAL, align: "center", bold: true }));
  s.addText("本音", T({ x: 2.05, y: 3.35, w: 0.9, h: 0.5, fontSize: 12, color: WHITE, align: "center", valign: "middle", bold: true }));
  s.addText([
    { text: "社会的浸透理論", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "関係は、玉ねぎの皮をむくように浅い話題から深い話題へ、少しずつ進む。", options: { breakLine: true } },
    { text: " ", options: { breakLine: true, fontSize: 8 } },
    { text: "自己開示と好意（メタ分析）", options: { bold: true, color: CORAL, breakLine: true } },
    { text: "打ち明けた人は好かれやすく、好きな人には打ち明けたくなり、打ち明けた相手を好きになる。" },
  ], T({ x: 4.7, y: 1.6, w: 4.5, h: 3.8, fontSize: 15, color: INK, paraSpaceAfter: 4 }));
  s.addText("良い問いは、相手が安心して一枚ずつ皮をむける「きっかけ」になる。", T({ x: 0.8, y: 5.7, w: 8.4, h: 0.6, fontSize: 16, bold: true, color: INK }));

  // ---------- 19 ACR ----------
  s = content("良い知らせには「質問」で応える", "出典：Gable, S. L., Reis, H. T., Impett, E. A., & Asher, E. R. (2004). Journal of Personality and Social Psychology, 87(2), 228–245.");
  s.addText("友達：「英検、合格したよ！」　あなたの返し方は？", T({ x: 0.8, y: 1.3, w: 8.4, h: 0.5, fontSize: 17, bold: true, color: INK }));
  const g = [
    ["積極的・建設的", "「すごい！どうやって勉強したの？受かったとき、どんな気持ちだった？」", TEALT, TEAL],
    ["消極的・建設的", "「へえ、よかったね」", GRAY, MUTE],
    ["積極的・破壊的", "「でも次の級はもっと難しいよ」", GRAY, MUTE],
    ["消極的・破壊的", "「ところで、お昼どうする？」", GRAY, MUTE],
  ];
  for (let i = 0; i < 4; i++) {
    const x = 0.8 + (i % 2) * 4.3, y = 2.0 + Math.floor(i / 2) * 1.75;
    card(s, x, y, 4.1, 1.55, g[i][2]);
    s.addText(g[i][0], T({ x: x + 0.2, y: y + 0.12, w: 3.7, h: 0.4, fontSize: 15, bold: true, color: g[i][3] }));
    s.addText(g[i][1], T({ x: x + 0.2, y: y + 0.55, w: 3.7, h: 0.95, fontSize: 14, color: INK, bold: i === 0 }));
  }
  s.addText("相手が積極的・建設的に反応してくれる関係ほど、親密さや満足度が高かった。", T({ x: 0.8, y: 5.65, w: 8.4, h: 0.6, fontSize: 16, bold: true, color: CORAL }));
  s.addNotes("4つの反応パターンの会話例は発表者作成。積極的・建設的な反応の多くは『質問で詳しく聞く』形をとる。");

  // ---------- 20 Schein ----------
  s = content("「謙虚な問いかけ」という姿勢", "出典：Schein, E. H. (2013). Humble inquiry: The gentle art of asking instead of telling. Berrett-Koehler.（邦訳：金井壽宏 監訳『問いかける技術』英治出版, 2014）");
  card(s, 0.8, 1.45, 4.0, 2.6, GRAY);
  card(s, 5.2, 1.45, 4.0, 2.6, TINT);
  s.addText("教える・言う", T({ x: 1.0, y: 1.6, w: 3.6, h: 0.4, fontSize: 17, bold: true, color: MUTE, align: "center" }));
  s.addText("「それはこうすべきだよ」\n\n自分が上、相手が下になりやすい", T({ x: 1.05, y: 2.15, w: 3.5, h: 1.7, fontSize: 15, color: INK }));
  s.addText("謙虚に問いかける", T({ x: 5.4, y: 1.6, w: 3.6, h: 0.4, fontSize: 17, bold: true, color: CORAL, align: "center" }));
  s.addText("「どう考えているか、教えてくれる？」\n\n対等で、信頼が育つ", T({ x: 5.45, y: 2.15, w: 3.5, h: 1.7, fontSize: 15, color: INK }));
  s.addShape(S.RIGHT_ARROW, { x: 4.75, y: 2.5, w: 0.5, h: 0.45, fill: { color: SUN }, line: { color: SUN } });
  s.addText([
    { text: "シャインの定義（要約）", options: { bold: true, color: TEAL, breakLine: true } },
    { text: "答えを知らないことを認め、相手への純粋な関心から問いかけ、相手に頼る技術。人間関係を築く土台になる。" },
  ], T({ x: 0.8, y: 4.35, w: 8.4, h: 1.5, fontSize: 16, color: INK, paraSpaceAfter: 6 }));

  // ---------- 21 Edmondson ----------
  s = content("問いが「安心できる場」をつくる", "出典：Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350–383.");
  s.addImage({ data: await icon("FaShieldHeart", TEAL), x: 0.9, y: 1.5, w: 1.1, h: 1.1 });
  s.addText([
    { text: "心理的安全性", options: { bold: true, fontSize: 22, color: TEAL, breakLine: true } },
    { text: "「質問や失敗を話しても大丈夫」と、チームの皆が思える状態", options: { fontSize: 16, color: INK } },
  ], T({ x: 2.3, y: 1.45, w: 6.9, h: 1.4, paraSpaceAfter: 4 }));
  const flow = ["心理的安全性が高い", "質問・相談・失敗の共有が増える", "チームの学びが深まる"];
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.95;
    card(s, x, 3.2, 2.5, 1.3, i === 1 ? TINT : TEALT);
    s.addText(flow[i], T({ x: x + 0.12, y: 3.2, w: 2.26, h: 1.3, fontSize: 14, bold: true, color: INK, align: "center", valign: "middle" }));
    if (i < 2) s.addShape(S.RIGHT_ARROW, { x: x + 2.55, y: 3.65, w: 0.35, h: 0.4, fill: { color: SUN }, line: { color: SUN } });
  }
  s.addText("部活・ゼミ・グループワークでも：先輩や先生が「何か困ってない？」と問いかけることが、安心の入口になる。", T({ x: 0.8, y: 4.9, w: 8.4, h: 1.2, fontSize: 16, color: INK }));
  s.addNotes("研究は企業の作業チーム対象。学生生活への当てはめは発表者による応用。");

  // ================= PART 3 =================
  sec("第3部 関係を深める問いの技術");
  await divider(3, "関係を深める\n問いの技術", "AIで鍛えた問い方を、人への問い方へ", "FaKey");

  // ---------- 23 mapping ----------
  s = content("AIの問い方を、人への問い方に", "AI側：西岡（2026）および同氏の記事（ダイヤモンド・オンライン）より／人側：発表者による応用");
  const map = [
    ["目的と条件を伝える", "「〇〇で迷ってて」と状況を先に共有"],
    ["大きな問いを分解する", "「どんな人？」より「最近ハマってることある？」"],
    ["答えでなくヒントを求める", "答えを押しつけず「どうしたいと思ってる？」と聞く"],
    ["反論を求める", "「私の考え、どこか変だと思う？」と意見を求める"],
  ];
  s.addText("AIへの問い術", T({ x: 0.8, y: 1.3, w: 3.4, h: 0.4, fontSize: 15, bold: true, color: MUTE, align: "center" }));
  s.addText("人への問い術", T({ x: 4.9, y: 1.3, w: 4.3, h: 0.4, fontSize: 15, bold: true, color: CORAL, align: "center" }));
  for (let i = 0; i < 4; i++) {
    const y = 1.85 + i * 1.08;
    card(s, 0.8, y, 3.4, 0.9, GRAY);
    s.addText(map[i][0], T({ x: 0.95, y, w: 3.1, h: 0.9, fontSize: 15, bold: true, color: INK, valign: "middle" }));
    s.addShape(S.RIGHT_ARROW, { x: 4.33, y: y + 0.25, w: 0.45, h: 0.4, fill: { color: SUN }, line: { color: SUN } });
    card(s, 4.9, y, 4.3, 0.9, TINT);
    s.addText(map[i][1], T({ x: 5.05, y, w: 4.0, h: 0.9, fontSize: 14, color: INK, valign: "middle" }));
  }
  s.addText("ちがいは一つ：人への問いは、相手を「動かす道具」ではなく「知りたい相手」に向けるもの。", T({ x: 0.8, y: 6.15, w: 8.4, h: 0.5, fontSize: 14, bold: true, color: TEAL }));

  // ---------- 24 open/closed ----------
  s = content("「閉じた問い」と「開いた問い」", "出典：Miller, W. R., & Rollnick, S. (2013). Motivational interviewing: Helping people change (3rd ed.). Guilford Press.（開かれた質問の考え方）");
  card(s, 0.8, 1.45, 4.0, 3.3, GRAY);
  card(s, 5.2, 1.45, 4.0, 3.3, TEALT);
  s.addText("閉じた問い", T({ x: 1.0, y: 1.6, w: 3.6, h: 0.45, fontSize: 19, bold: true, color: MUTE, align: "center" }));
  s.addText("はい／いいえ、一言で答えられる", T({ x: 1.0, y: 2.1, w: 3.6, h: 0.4, fontSize: 13, color: MUTE, align: "center" }));
  s.addText("「部活、楽しい？」\n「出身はどこ？」", T({ x: 1.1, y: 2.7, w: 3.4, h: 1.0, fontSize: 17, color: INK }));
  s.addText("会話の入口・確認に便利", T({ x: 1.1, y: 3.95, w: 3.4, h: 0.5, fontSize: 14, bold: true, color: MUTE }));
  s.addText("開いた問い", T({ x: 5.4, y: 1.6, w: 3.6, h: 0.45, fontSize: 19, bold: true, color: TEAL, align: "center" }));
  s.addText("相手が自分の言葉で語れる", T({ x: 5.4, y: 2.1, w: 3.6, h: 0.4, fontSize: 13, color: TEAL, align: "center" }));
  s.addText("「部活で最近うれしかったことは？」\n「地元のおすすめってどこ？」", T({ x: 5.5, y: 2.7, w: 3.5, h: 1.2, fontSize: 16, color: INK }));
  s.addText("話が広がり、人柄が見える", T({ x: 5.5, y: 3.95, w: 3.4, h: 0.5, fontSize: 14, bold: true, color: TEAL }));
  s.addText("コツ：閉じた問いで入り、開いた問いで広げ、フォローアップで深める。", T({ x: 0.8, y: 5.1, w: 8.4, h: 0.8, fontSize: 17, bold: true, color: CORAL }));
  s.addNotes("動機づけ面接では『開かれた質問』を基本技法の一つとしている。会話例は発表者作成。");

  // ---------- 25 follow-up 3 types ----------
  s = content("フォローアップ質問の3つの型", "Huang et al. (2017) のフォローアップ質問の知見をもとに、発表者が型として整理");
  const fu = [
    ["FaMagnifyingGlass", "出来事を深める", "「それで、どうなったの？」\n「具体的にはどんな感じ？」", TEAL, TEALT],
    ["FaFaceSmile", "気持ちを聞く", "「そのとき、どう感じた？」\n「何がうれしかった？」", CORAL, TINT],
    ["FaCompass", "理由・価値観を聞く", "「なんでそれを選んだの？」\n「何が決め手だった？」", TEAL, TEALT],
  ];
  for (let i = 0; i < 3; i++) {
    const x = 0.8 + i * 2.9;
    card(s, x, 1.45, 2.6, 3.9, fu[i][4]);
    s.addShape(S.OVAL, { x: x + 0.85, y: 1.7, w: 0.9, h: 0.9, fill: { color: fu[i][3] }, line: { color: fu[i][3] } });
    s.addImage({ data: await icon(fu[i][0], WHITE), x: x + 1.08, y: 1.93, w: 0.44, h: 0.44 });
    s.addText(fu[i][1], T({ x: x + 0.15, y: 2.8, w: 2.3, h: 0.5, fontSize: 17, bold: true, color: INK, align: "center" }));
    s.addText(fu[i][2], T({ x: x + 0.2, y: 3.45, w: 2.2, h: 1.7, fontSize: 14, color: INK }));
  }
  s.addText("相手の「言葉」を拾って問い返すと、「ちゃんと聞いてるよ」が伝わる。", T({ x: 0.8, y: 5.65, w: 8.4, h: 0.6, fontSize: 17, bold: true, color: CORAL }));

  // ---------- 26 avoid ----------
  s = content("関係を壊しやすい問い", "出典：Schein (2013) 前掲（相手を誘導・対決させる問いの注意点）／Huang et al. (2017) 前掲（話題の切り替え）。言い換え例は発表者作成");
  const ng = [
    ["責める「なぜ」", "「なんでできないの？」", "「何があったの？」"],
    ["答えありきの誘導", "「〇〇した方がいいと思わない？」", "「あなたはどうしたい？」"],
    ["自分の話にすり替え", "「私なんてもっと大変で…」", "「それで、どうなったの？」"],
    ["質問攻め（尋問）", "相づちなしで次々に質問", "一つ聞いたら、反応してから次へ"],
  ];
  s.addText("NG", T({ x: 3.2, y: 1.3, w: 2.8, h: 0.4, fontSize: 15, bold: true, color: MUTE, align: "center" }));
  s.addText("言い換え", T({ x: 6.4, y: 1.3, w: 2.8, h: 0.4, fontSize: 15, bold: true, color: TEAL, align: "center" }));
  for (let i = 0; i < 4; i++) {
    const y = 1.8 + i * 1.1;
    s.addText(ng[i][0], T({ x: 0.8, y, w: 2.3, h: 0.9, fontSize: 15, bold: true, color: CORAL, valign: "middle" }));
    card(s, 3.2, y, 2.8, 0.9, GRAY);
    s.addText(ng[i][1], T({ x: 3.3, y, w: 2.6, h: 0.9, fontSize: 13, color: INK, valign: "middle" }));
    card(s, 6.4, y, 2.8, 0.9, TEALT);
    s.addText(ng[i][2], T({ x: 6.5, y, w: 2.6, h: 0.9, fontSize: 13, color: INK, valign: "middle", bold: true }));
  }
  s.addText("問いは「関心」にも「攻撃」にもなる。主語を相手に、目的を理解に。", T({ x: 0.8, y: 6.2, w: 8.4, h: 0.45, fontSize: 15, bold: true, color: INK }));

  // ---------- 27 問いのデザイン & Q思考 ----------
  s = content("グループで使える問いのデザイン", "出典：安斎勇樹・塩瀬隆之（2020）『問いのデザイン：創造的対話のファシリテーション』学芸出版社／Berger, W. (2014). A more beautiful question. Bloomsbury.（邦訳『Q思考』ダイヤモンド社, 2016）");
  card(s, 0.8, 1.45, 4.0, 4.3, TINT);
  s.addText("問いのデザイン", T({ x: 1.0, y: 1.6, w: 3.6, h: 0.45, fontSize: 18, bold: true, color: CORAL }));
  s.addText("問いとは「集団の創造的対話を促進する媒体」。\n\n良い問いは、メンバーの考えを引き出し、みんなで話したくなる場をつくる。", T({ x: 1.0, y: 2.15, w: 3.6, h: 3.4, fontSize: 15, color: INK }));
  card(s, 5.2, 1.45, 4.0, 4.3, TEALT);
  s.addText("Q思考の3ステップ", T({ x: 5.4, y: 1.6, w: 3.6, h: 0.45, fontSize: 18, bold: true, color: TEAL }));
  const q3 = [["Why?", "なぜ、こうなっている？"], ["What if?", "もし、〜だったら？"], ["How?", "どうやって実現する？"]];
  for (let i = 0; i < 3; i++) {
    const y = 2.25 + i * 1.12;
    s.addShape(S.ROUNDED_RECTANGLE, { x: 5.45, y, w: 1.35, h: 0.8, fill: { color: TEAL }, line: { color: TEAL }, rectRadius: 0.1 });
    s.addText(q3[i][0], T({ x: 5.45, y, w: 1.35, h: 0.8, fontSize: 15, bold: true, color: WHITE, align: "center", valign: "middle" }));
    s.addText(q3[i][1], T({ x: 6.95, y, w: 2.1, h: 0.8, fontSize: 14, color: INK, valign: "middle" }));
  }

  // ================= PART 4 =================
  sec("第4部 実践とまとめ");
  // ---------- 28 work ----------
  s = content("やってみよう：3分ペアワーク", "ワークの設計は Huang et al. (2017)、Aron et al. (1997) の知見をもとに発表者が作成");
  s.addImage({ data: await icon("FaStopwatch", CORAL), x: 8.2, y: 1.35, w: 0.9, h: 0.9 });
  const work = [
    ["1", "Aさんが開いた問いを1つ", "例：「最近、時間を忘れて夢中になったことは？」"],
    ["2", "Bさんが答える（約1分）", "Aさんはうなずき・相づちで聞く"],
    ["3", "Aさんがフォローアップを2回", "出来事を深める／気持ち／理由の型を使う"],
    ["4", "交代して、最後に感想を共有", "聞かれてどう感じた？　何がうれしかった？"],
  ];
  for (let i = 0; i < 4; i++) {
    const y = 1.45 + i * 1.18;
    card(s, 0.8, y, 7.1, 1.0, i % 2 ? GRAY : TINT);
    s.addShape(S.OVAL, { x: 1.0, y: y + 0.18, w: 0.64, h: 0.64, fill: { color: CORAL }, line: { color: CORAL } });
    s.addText(work[i][0], T({ x: 1.0, y: y + 0.18, w: 0.64, h: 0.64, fontSize: 18, bold: true, color: WHITE, align: "center", valign: "middle" }));
    s.addText(work[i][1], T({ x: 1.85, y: y + 0.1, w: 5.9, h: 0.42, fontSize: 16, bold: true, color: INK }));
    s.addText(work[i][2], T({ x: 1.85, y: y + 0.52, w: 5.9, h: 0.4, fontSize: 13, color: MUTE }));
  }
  s.addText("話す内容より「聞かれる体験」に注目してください。", T({ x: 0.8, y: 6.2, w: 8.4, h: 0.45, fontSize: 15, bold: true, color: TEAL }));
  s.addNotes("時間：1人1分半×2。終了後に2〜3組に感想を聞く。");

  // ---------- 29 summary (dark) ----------
  s = pres.addSlide({ masterName: "DARK", sectionTitle: section });
  s.addText("まとめ", T({ x: 0.8, y: 0.5, w: 8.4, h: 0.7, fontSize: 30, bold: true, color: WHITE }));
  s.addText("AIは問いで「答え」が変わる。\n人は問いで「関係」が変わる。", T({ x: 0.8, y: 1.35, w: 8.4, h: 1.3, fontSize: 24, bold: true, color: SUN }));
  s.addText("明日から使える3つの問い", T({ x: 0.8, y: 2.95, w: 8.4, h: 0.5, fontSize: 17, bold: true, color: "C9CDE0" }));
  const todo = [
    ["FaReply", "1日1回、フォローアップ質問をする", "「それで、どうなったの？」"],
    ["FaStar", "良い知らせには、質問で応える", "「すごい！どうやったの？」"],
    ["FaArrowsRotate", "責める「なぜ」を「何が」に変える", "「何があったの？」"],
  ];
  for (let i = 0; i < 3; i++) {
    const y = 3.55 + i * 1.05;
    s.addShape(S.OVAL, { x: 0.8, y: y + 0.05, w: 0.75, h: 0.75, fill: { color: CORAL }, line: { color: CORAL } });
    s.addImage({ data: await icon(todo[i][0], WHITE), x: 1.0, y: y + 0.25, w: 0.35, h: 0.35 });
    s.addText(todo[i][1], T({ x: 1.85, y: y, w: 7.3, h: 0.45, fontSize: 18, bold: true, color: WHITE }));
    s.addText(todo[i][2], T({ x: 1.85, y: y + 0.45, w: 7.3, h: 0.4, fontSize: 14, color: "C9CDE0" }));
  }
  s.addText("ご清聴ありがとうございました。最後に…質問をどうぞ！", T({ x: 0.8, y: 6.75, w: 8.0, h: 0.4, fontSize: 14, color: SUN }));

  // ---------- 30-31 references ----------
  const refs1 = [
    "西岡壱誠（2026）『東大式 問い力 AIのしつけ方』徳間書店.　※本発表では出版社の内容紹介・書店掲載の目次を参照",
    "西岡壱誠「『和訳して』で思考停止する子、AI使って爆伸びする子の差」東洋経済オンライン. https://toyokeizai.net/articles/-/963952",
    "西岡壱誠「東大生は生成AIに『答えを教えて』と言わない。では何を聞く？考える力を伸ばす『すごい質問』」ダイヤモンド・オンライン. https://diamond.jp/articles/-/400661",
    "西岡壱誠「東大生は生成AIに『当たり障りのない答え』を言わせない！『自分の弱点』をあぶり出す質問とは？」ダイヤモンド・オンライン. https://diamond.jp/articles/-/400672",
    "安斎勇樹・塩瀬隆之（2020）『問いのデザイン：創造的対話のファシリテーション』学芸出版社.",
    "Berger, W. (2014). A more beautiful question. Bloomsbury.（鈴木立哉 訳『Q思考』ダイヤモンド社, 2016）",
    "Schein, E. H. (2013). Humble inquiry. Berrett-Koehler.（金井壽宏 監訳『問いかける技術』英治出版, 2014）",
  ];
  const refs2 = [
    "Huang, K., Yeomans, M., Brooks, A. W., Minson, J., & Gino, F. (2017). It doesn't hurt to ask: Question-asking increases liking. Journal of Personality and Social Psychology, 113(3), 430–452. https://doi.org/10.1037/pspi0000097　※2025年に訂正が公表",
    "Kardas, M., Kumar, A., & Epley, N. (2022). Overly shallow?: Miscalibrated expectations create a barrier to deeper conversation. JPSP, 122(3), 367–398. https://doi.org/10.1037/pspa0000281",
    "Aron, A., Melinat, E., Aron, E. N., Vallone, R. D., & Bator, R. J. (1997). The experimental generation of interpersonal closeness. PSPB, 23(4), 363–377. https://doi.org/10.1177/0146167297234003",
    "Altman, I., & Taylor, D. A. (1973). Social penetration: The development of interpersonal relationships. Holt, Rinehart & Winston.",
    "Collins, N. L., & Miller, L. C. (1994). Self-disclosure and liking: A meta-analytic review. Psychological Bulletin, 116(3), 457–475. https://doi.org/10.1037/0033-2909.116.3.457",
    "Gable, S. L., Reis, H. T., Impett, E. A., & Asher, E. R. (2004). What do you do when things go right? JPSP, 87(2), 228–245. https://doi.org/10.1037/0022-3514.87.2.228",
    "Reis, H. T., & Shaver, P. (1988). Intimacy as an interpersonal process. In S. Duck (Ed.), Handbook of personal relationships (pp. 367–389). Wiley.",
    "Edmondson, A. (1999). Psychological safety and learning behavior in work teams. Administrative Science Quarterly, 44(2), 350–383. https://doi.org/10.2307/2666999",
    "Miller, W. R., & Rollnick, S. (2013). Motivational interviewing: Helping people change (3rd ed.). Guilford Press.",
  ];
  sec("参考文献");
  for (const [title, list, fs] of [["参考文献①　書籍・記事", refs1, 13], ["参考文献②　学術論文・専門書", refs2, 11]]) {
    s = content(title, "Web記事の閲覧日：2026年12月15日");
    s.addText(list.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < list.length - 1 } })),
      T({ x: 0.8, y: 1.35, w: 8.4, h: 5.25, fontSize: fs, color: INK, paraSpaceAfter: 7 }));
  }

  await pres.writeFile({ fileName: OUT });
  console.log("wrote", OUT);
}
main().catch((e) => { console.error(e); process.exit(1); });
