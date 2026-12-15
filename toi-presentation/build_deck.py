# -*- coding: utf-8 -*-
"""「問いの価値〜自分への問いで思考を整理する」スライド生成スクリプト.

DESIGN.md / outline.md にもとづき、python-pptx で 4:3（10 × 7.5 in）・全30枚の
toi-no-kachi.pptx を生成する。再実行すると同じ内容のファイルを上書きする。

    python3 build_deck.py
"""
import math
import os
import re

from lxml import etree
from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.dml import MSO_LINE
from pptx.enum.shapes import MSO_CONNECTOR, MSO_SHAPE
from pptx.enum.text import MSO_ANCHOR, PP_ALIGN
from pptx.oxml.ns import qn
from pptx.util import Emu, Inches, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "toi-no-kachi.pptx")

# ---------------------------------------------------------------- 色・フォント
NAVY = RGBColor(0x1F, 0x2A, 0x44)
AMBER = RGBColor(0xE8, 0xA3, 0x3D)
GRAY = RGBColor(0x8A, 0x93, 0xA6)
LIGHT = RGBColor(0xEE, 0xF0, 0xF4)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
FONT = "メイリオ"

# レイアウト定数（インチ）
SW, SH = 10.0, 7.5
ML = 0.5            # 左右マージン
CW = SW - 2 * ML    # 本文幅 9.0
BODY_TOP = 1.65     # 本文開始
BODY_BOTTOM = 6.65  # 本文下限（これより下は出典・ページ番号）


def blend(c1, c2, t):
    """c1 と c2 を t(0..1) で混ぜた色（t=0 で c1）。"""
    return RGBColor(*[round(a + (b - a) * t) for a, b in zip(c1, c2)])


# ---------------------------------------------------------------- 文字幅の概算
def char_em(ch):
    """1文字の幅（em）。全角=1、半角英数≒0.55。"""
    if ord(ch) < 0x2000 or 0xFF61 <= ord(ch) <= 0xFF9F:
        return 0.3 if ch == " " else 0.58
    return 1.0


def text_width(text, size_pt):
    return sum(char_em(c) for c in text) * size_pt / 72.0


def est_lines(text, size_pt, width_in):
    total = 0
    for para in text.split("\n"):
        w = text_width(para, size_pt)
        total += max(1, math.ceil(w / (width_in * 0.97)))
    return total


def line_h(size_pt, factor=1.45):
    """1行の高さ（インチ）。メイリオは行高が大きいので 1.45em で見積もる。"""
    return size_pt * factor / 72.0


# ---------------------------------------------------------------- 低レベル描画
def set_run_font(run, size, color=NAVY, bold=False, italic=False):
    f = run.font
    f.size = Pt(size)
    f.bold = bold
    f.italic = italic
    f.color.rgb = color
    f.name = FONT  # latin
    rPr = run._r.get_or_add_rPr()
    for tag in ("a:ea", "a:cs"):
        el = rPr.find(qn(tag))
        if el is None:
            el = etree.SubElement(rPr, qn(tag))
        el.set("typeface", FONT)
    # latin / ea / cs の順序をスキーマ順に整える
    order = {qn("a:latin"): 0, qn("a:ea"): 1, qn("a:cs"): 2}
    fonts = [c for c in rPr if c.tag in order]
    for c in fonts:
        rPr.remove(c)
    for c in sorted(fonts, key=lambda e: order[e.tag]):
        rPr.append(c)


def fill_tf(tf, paras, size=18, color=NAVY, bold=False, align=PP_ALIGN.LEFT,
            anchor=MSO_ANCHOR.TOP, margin=(0.05, 0.03, 0.05, 0.03), space_after=0,
            line_spacing=None):
    """paras: 文字列、または段落のリスト。段落は文字列か run のリスト。
    run は文字列か (text, {size,color,bold,italic}) 。"""
    tf.word_wrap = True
    tf.auto_size = None
    l, t, r, b = margin
    tf.margin_left, tf.margin_top = Inches(l), Inches(t)
    tf.margin_right, tf.margin_bottom = Inches(r), Inches(b)
    tf.vertical_anchor = anchor
    if isinstance(paras, str):
        paras = paras.split("\n")
    for i, para in enumerate(paras):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        if space_after:
            p.space_after = Pt(space_after)
        if line_spacing:
            p.line_spacing = line_spacing
        runs = [para] if isinstance(para, (str, tuple)) else para
        for item in runs:
            if isinstance(item, tuple):
                txt, o = item
            else:
                txt, o = item, {}
            r = p.add_run()
            r.text = txt
            set_run_font(r, o.get("size", size), o.get("color", color),
                         o.get("bold", bold), o.get("italic", False))
    return tf


def textbox(slide, x, y, w, h, paras, **kw):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    fill_tf(tb.text_frame, paras, **kw)
    return tb


def shape(slide, kind, x, y, w, h, fill=None, line=None, line_w=1.5, dash=False,
          paras=None, rot=0, **kw):
    s = slide.shapes.add_shape(kind, Inches(x), Inches(y), Inches(w), Inches(h))
    if fill is None:
        s.fill.background()
    else:
        s.fill.solid()
        s.fill.fore_color.rgb = fill
    if line is None:
        s.line.fill.background()
    else:
        s.line.color.rgb = line
        s.line.width = Pt(line_w)
        if dash:
            s.line.dash_style = MSO_LINE.DASH
    s.shadow.inherit = False
    # テーマ由来の影（effectRef）を出さないよう p:style を外す
    st = s._element.find(qn("p:style"))
    if st is not None:
        s._element.remove(st)
    if rot:
        s.rotation = rot
    kw.setdefault("align", PP_ALIGN.CENTER)
    kw.setdefault("anchor", MSO_ANCHOR.MIDDLE)
    kw.setdefault("margin", (0.08, 0.04, 0.08, 0.04))
    if paras is not None:
        fill_tf(s.text_frame, paras, **kw)
    else:
        s.text_frame.word_wrap = True
    return s


def rrect(slide, x, y, w, h, radius=0.12, **kw):
    s = shape(slide, MSO_SHAPE.ROUNDED_RECTANGLE, x, y, w, h, **kw)
    s.adjustments[0] = min(0.5, radius / min(w, h))
    return s


def line(slide, x1, y1, x2, y2, color=NAVY, width=2.0, arrow_end=False,
         arrow_start=False, dash=False):
    c = slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT, Inches(x1), Inches(y1),
                                   Inches(x2), Inches(y2))
    c.line.color.rgb = color
    c.line.width = Pt(width)
    if dash:
        c.line.dash_style = MSO_LINE.DASH
    ln = c.line._get_or_add_ln()
    if arrow_start:
        el = etree.SubElement(ln, qn("a:headEnd"))
        el.set("type", "triangle"); el.set("w", "med"); el.set("len", "med")
    if arrow_end:
        el = etree.SubElement(ln, qn("a:tailEnd"))
        el.set("type", "triangle"); el.set("w", "med"); el.set("len", "med")
    return c


def tag(slide, x, y, label, size=12, right_align=False):
    """琥珀色の角丸ラベル。right_align=True なら x は右端。戻り値は幅。"""
    w = text_width(label, size) + 0.3
    h = size / 72.0 + 0.16
    if right_align:
        x = x - w
    rrect(slide, x, y, w, h, radius=h / 2, fill=AMBER, paras=label, size=size,
          bold=True, color=NAVY, margin=(0.04, 0.0, 0.04, 0.0))
    return w


def tag_w(label, size=12):
    return text_width(label, size) + 0.3


def num_circle(slide, x, y, d, label, size=20, fill=AMBER, color=NAVY):
    return shape(slide, MSO_SHAPE.OVAL, x, y, d, d, fill=fill, paras=str(label),
                 size=size, bold=True, color=color, margin=(0, 0, 0, 0))


def bullets(slide, x, y, w, items, size=20, gap=0.14, dot=True):
    """箇条書き。items は文字列か dict(text, chip, runs, color, bold)。
    1項目＝1テキストボックス。chip（タグ）は行の右端に置く。戻り値は下端 y。"""
    for it in items:
        if isinstance(it, str):
            it = {"text": it}
        chip = it.get("chip")
        chip_space = tag_w(chip, 12) + 0.15 if chip else 0
        indent = 0.32 if dot else 0
        tw = w - indent - chip_space
        txt = it.get("text") or "".join(r if isinstance(r, str) else r[0]
                                        for r in it["runs"])
        n = est_lines(txt, size, tw - 0.1)
        h = n * line_h(size) + 0.08
        if dot:
            d = 0.13
            shape(slide, MSO_SHAPE.OVAL, x + 0.04, y + line_h(size) / 2 + 0.04 - d / 2,
                  d, d, fill=AMBER)
        content = [it["runs"]] if "runs" in it else it["text"]
        textbox(slide, x + indent, y, tw, h, content, size=size,
                color=it.get("color", NAVY), bold=it.get("bold", False))
        if chip:
            tag(slide, x + w, y + (line_h(size) + 0.08 - 0.33) / 2 + 0.02, chip,
                right_align=True)
        y += h + gap
    return y


# ---------------------------------------------------------------- スライド枠
def base_slide(prs, page, part, title, source=None, notes="", title_tags=(),
               title_size=None):
    s = prs.slides.add_slide(prs.slide_layouts[6])  # 白紙
    # 部の名前（左上）
    textbox(s, ML, 0.25, 5.5, 0.32, part, size=12, color=GRAY,
            margin=(0, 0, 0, 0), anchor=MSO_ANCHOR.MIDDLE)
    # 右上のタグ
    tx = SW - ML
    for t in reversed(list(title_tags)):
        w = tag(s, tx, 0.22, t, size=14, right_align=True)
        tx -= w + 0.1
    # 見出し
    if title_size is None:
        title_size = 28 if text_width(title, 28) <= CW - 0.1 else 26
    textbox(s, ML, 0.6, CW, 0.85, title, size=title_size, bold=True, color=NAVY,
            margin=(0, 0, 0, 0), anchor=MSO_ANCHOR.MIDDLE)
    # 出典（右下）
    if source:
        textbox(s, ML, 6.78, 8.25, 0.52, source, size=9, color=GRAY,
                align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.BOTTOM, margin=(0, 0, 0, 0))
    # ページ番号（右下隅）
    textbox(s, 8.95, 6.98, 0.55, 0.3, str(page), size=10, color=GRAY,
            align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.BOTTOM, margin=(0, 0, 0, 0))
    s.notes_slide.notes_text_frame.text = notes
    return s


def person(slide, cx, cy, d, label="人", fill=NAVY, color=WHITE, size=None):
    return shape(slide, MSO_SHAPE.OVAL, cx - d / 2, cy - d / 2, d, d, fill=fill,
                 paras=label, size=size or max(12, int(d * 26)), bold=True,
                 color=color, margin=(0, 0, 0, 0))


def ai_icon(slide, cx, cy, d, fill=GRAY, color=WHITE, size=None):
    return rrect(slide, cx - d / 2, cy - d / 2, d, d, radius=d * 0.22, fill=fill,
                 paras="AI", size=size or max(12, int(d * 24)), bold=True,
                 color=color, margin=(0, 0, 0, 0))


# ================================================================= 各スライド
P_INTRO = "導入"
P1 = "第1部　問いの価値"
P2 = "第2部　問いの構造"
P3 = "第3部　自分への問い"
P4 = "第4部　AIと自問"
P_PRAC = "実践"
P_SUM = "まとめ"
P_REF = "出典"

SRC_402696 = "西岡壱誠, ダイヤモンド・オンライン 2026年11月（『東大式 問い力』より抜粋, 記事402696）"
SRC_BOOK = "西岡壱誠『東大式 問い力 AIのしつけ方』徳間書店, 2026"


def s01(prs):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    bg = s.background.fill
    bg.solid()
    bg.fore_color.rgb = NAVY
    # 右下の大きな？（薄い琥珀＝濃紺に琥珀を混ぜた色）
    textbox(s, 5.6, 2.2, 4.4, 5.3, "？", size=330, bold=True,
            color=blend(NAVY, AMBER, 0.28), align=PP_ALIGN.RIGHT,
            anchor=MSO_ANCHOR.BOTTOM, margin=(0, 0, 0, 0))
    textbox(s, 0.8, 2.0, 8.4, 1.4,
            [[("問い", {"color": AMBER}), ("の価値", {})]],
            size=60, bold=True, color=WHITE, margin=(0, 0, 0, 0),
            anchor=MSO_ANCHOR.BOTTOM)
    textbox(s, 0.8, 3.55, 8.4, 0.7, "〜自分への問いで思考を整理する", size=26,
            color=WHITE, margin=(0, 0, 0, 0))
    textbox(s, 0.8, 5.6, 6.0, 0.9,
            ["発表者：", "日付："], size=16, color=LIGHT, margin=(0, 0, 0, 0))
    s.notes_slide.notes_text_frame.text = (
        "今日は、問いの価値についてお話しします。AIで答えがすぐ手に入る時代だからこそ、"
        "自分に何を問うかで思考の質が変わります。最後に、明日から使える習慣と短いワークも用意しています。")


def s02(prs):
    s = base_slide(prs, 2, P_INTRO, "今日のゴール",
                   source="出典なし（本日のゴールは発表者作成）", notes=(
        "今日のゴールは4つです。理由を知る、分解できる、自分への問いで整理できる、そして習慣を1つ持ち帰る。"
        "最後の1つだけでも持ち帰っていただければ十分です。"))
    items = ["問いがAI活用と思考を左右する理由を知る",
             "大きな問いを小さな問いに分解できるようになる",
             "自分への問いで、考えを整理できるようになる",
             "明日から使う習慣を1つ持ち帰る"]
    y = 1.95
    for it in items:
        rrect(s, 0.8, y, 8.4, 0.95, radius=0.12, fill=LIGHT)
        shape(s, MSO_SHAPE.RECTANGLE, 1.15, y + 0.27, 0.42, 0.42, fill=WHITE,
              line=AMBER, line_w=3)
        textbox(s, 1.9, y + 0.1, 7.1, 0.75, it, size=20, anchor=MSO_ANCHOR.MIDDLE)
        y += 1.15


def s03(prs):
    s = base_slide(prs, 3, P_INTRO, "あなたはAIに何を聞いていますか？",
                   source=SRC_402696, notes=(
        "皆さんは最近AIに何を聞きましたか。漠然と相談すると、無難な一般論が返ってきがちです。"
        "今回の中心資料の著者は、それはAIの能力ではなく聞き方の問題だという趣旨のことを書いています。"))
    # 人物側の吹き出し
    b1 = shape(s, MSO_SHAPE.ROUNDED_RECTANGULAR_CALLOUT, 1.55, 1.7, 3.3, 1.15,
               fill=WHITE, line=NAVY, line_w=2,
               paras=[[("漠然とした相談", {"size": 14, "color": GRAY})],
                      [("結果が出ないのはなぜ？", {"bold": True})]], size=18)
    b1.adjustments[0] = -0.38
    b1.adjustments[1] = 0.85
    person(s, 1.0, 3.35, 0.85)
    # AI側の吹き出し（グレーで薄く）
    b2 = shape(s, MSO_SHAPE.ROUNDED_RECTANGULAR_CALLOUT, 5.15, 1.7, 3.3, 1.15,
               fill=LIGHT, line=GRAY, line_w=1.25,
               paras=[[("一般論の助言……", {"color": GRAY})]], size=18)
    b2.adjustments[0] = 0.38
    b2.adjustments[1] = 0.85
    ai_icon(s, 9.0, 3.35, 0.8, fill=LIGHT, color=GRAY)
    s.shapes[-1].line.color.rgb = GRAY
    bullets(s, 0.6, 4.05, 8.8, [
        "仕事で行き詰まり、AIに漠然と相談する",
        "返ってくるのは、当たり障りのない一般論になりがち",
        "AIの能力ではなく、聞き方に原因があるという趣旨",
        {"text": "最近AIに聞いた質問を1つ思い出してください", "bold": True},
    ], size=20, gap=0.1)


def s04(prs):
    s = base_slide(prs, 4, P_INTRO, "答えはすぐ手に入る時代",
                   source=SRC_BOOK + " 出版社紹介文の趣旨", notes=(
        "本の紹介文は、これからのビジネスパーソンに必要なのはリサーチ力より、優秀な部下であるAIを使いこなす"
        "問いの力だという趣旨です。私はこれを、価値の重心が問いの側へ移ったと解釈しています。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "AIは、秒速で答えを返す優秀な部下のような存在",
        "求められるのは調べる力より、AIを使いこなす問いの力",
        "価値の重心は、答えの側から問いの側へ",
    ], size=20, gap=0.06)
    # 天秤
    cx, cy, half, ang = 5.0, 5.15, 2.95, 6.0
    dy = half * math.sin(math.radians(ang))
    dx = half * math.cos(math.radians(ang))
    shape(s, MSO_SHAPE.RECTANGLE, cx - half, cy - 0.06, 2 * half, 0.12, fill=NAVY,
          rot=ang)
    shape(s, MSO_SHAPE.ISOSCELES_TRIANGLE, cx - 0.55, cy, 1.1, 1.2, fill=NAVY)
    shape(s, MSO_SHAPE.RECTANGLE, cx - 1.0, cy + 1.2, 2.0, 0.13, fill=NAVY)
    shape(s, MSO_SHAPE.OVAL, cx - 0.12, cy - 0.12, 0.24, 0.24, fill=AMBER)
    lx, ly = cx - dx, cy - dy
    rx, ry = cx + dx, cy + dy
    cw, ch = 3.3, 1.05
    # 左皿（答え）
    line(s, lx, ly - 0.25, lx, ly - 0.05, color=NAVY, width=2)
    rrect(s, max(0.6, lx - cw / 2 + 0.15), ly - 0.25 - ch, cw, ch, fill=WHITE, line=NAVY,
          line_w=2, paras=[[("答え", {"bold": True, "size": 18})],
                           [("（調べる・覚える）", {"size": 14})]], size=16)
    # 右皿（問い）
    line(s, rx, ry - 0.25, rx, ry - 0.05, color=NAVY, width=2)
    rrect(s, min(9.4 - cw, rx - cw / 2 - 0.15), ry - 0.25 - ch, cw, ch, fill=AMBER, line=AMBER,
          paras=[[("問い", {"bold": True, "size": 18})],
                 [("（何を聞くか・どう分けるか）", {"size": 14})]], size=16)
    tag(s, cx, 3.25, "発表者の解釈", size=12)
    # タグは中央寄せにしたいので位置を補正
    t = s.shapes[-1]
    t.left = Inches(cx) - t.width // 2


def s05(prs):
    s = base_slide(prs, 5, P1, "『東大式 問い力 AIのしつけ方』の紹介",
                   source=SRC_BOOK + " 目次・著者紹介", notes=(
        "今日の中心資料は、西岡壱誠さんの新刊です。目次は4章で、問いの力、大小の問いの使い分け、分解、"
        "そして脳を鍛えるという流れです。今日の構成もおおむねこの流れに沿っています。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "著者：西岡壱誠（偏差値35から2浪で東大に合格）",
        "『ドラゴン桜2』の編集、ドラマの脚本監修を担当",
        "徳間書店, 2026年10月刊",
    ], size=18, gap=0.04)
    # 書影の枠
    bx, by, bw, bh = 0.6, 3.45, 2.2, 3.05
    shape(s, MSO_SHAPE.RECTANGLE, bx, by, bw, bh, fill=NAVY,
          paras=[[("東大式", {"size": 20, "bold": True})],
                 [("問い力", {"size": 28, "bold": True, "color": AMBER})],
                 [("AIのしつけ方", {"size": 14})],
                 [(" ", {"size": 10})],
                 [("西岡壱誠", {"size": 14})],
                 [("徳間書店", {"size": 12, "color": LIGHT})]],
          color=WHITE, size=14)
    chapters = ["第1章「AI時代に必要な「問いの力」」",
                "第2章「大きな問いと小さな問いを使いこなす」",
                "第3章「問いを分解してAIをしつける」",
                "第4章「脳を鍛えてAIを最強のビジネスパートナーに育てる」"]
    y = 3.45
    for i, c in enumerate(chapters, 1):
        rrect(s, 3.15, y, 6.25, 0.68, fill=LIGHT)
        num_circle(s, 3.27, y + 0.1, 0.48, i, size=16)
        textbox(s, 3.85, y + 0.02, 5.5, 0.64, c, size=15, anchor=MSO_ANCHOR.MIDDLE)
        y += 0.79


def s06(prs):
    s = base_slide(prs, 6, P1, "本の主張：AIの答えは問い方で変わる",
                   source="西岡壱誠, ダイヤモンド・オンライン 2026年11月（『東大式 問い力』より抜粋, 記事402696・402697）",
                   notes=(
        "本からの抜粋記事では、AIの答えが平凡なのは質問の仕方の問題だという趣旨が書かれています。"
        "さらに、問いを4つの型で分解しないと決まりきった答えになる、とも述べています。4型は後で使います。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "AIの能力ではなく、質問の仕方に問題があるという趣旨",
        "問いを型で分解しないと、決まりきった答えが返る",
        "分解の型として4つが示されている",
    ], size=20, gap=0.06)
    cells = [("What", "具体"), ("What", "抽象"), ("Why", "根拠"), ("Which", "比較")]
    x0, y0, cw, ch, g = 1.2, 3.55, 3.7, 1.35, 0.2
    for i, (en, ja) in enumerate(cells):
        x = x0 + (i % 2) * (cw + g)
        y = y0 + (i // 2) * (ch + g)
        shape(s, MSO_SHAPE.RECTANGLE, x, y, cw, ch, fill=WHITE, line=NAVY, line_w=2,
              paras=[[(en, {"color": AMBER, "bold": True, "size": 26}),
                      ("・" + ja, {"color": AMBER, "bold": True, "size": 26})]],
              size=26)


def s07(prs):
    s = base_slide(prs, 7, P1, "著者の別の本から：AIには答えよりヒントを",
                   title_tags=["参考：別の本"],
                   source="西岡壱誠, ダイヤモンド・オンライン 2026（『東大式インプット大全』より）",
                   notes=(
        "これは同じ著者の別の本、東大式インプット大全からの抜粋記事です。東大生はAIに答えを丸ごと求めず、"
        "最初の一歩のヒントだけを頼むという趣旨です。考えるのはあくまで自分、という姿勢が共通しています。"))
    rrect(s, 0.6, 1.65, 8.8, 0.62, fill=LIGHT, line=GRAY, line_w=1.25,
          paras="※『東大式 問い力』ではなく『東大式インプット大全』の抜粋", size=18,
          align=PP_ALIGN.LEFT, margin=(0.2, 0.03, 0.1, 0.03))
    bullets(s, 0.6, 2.55, 5.4, [
        "東大生はAIに答えではなくヒントを求める、という趣旨",
        "例：最初の一歩のヒントだけを頼み、答えは伏せてもらう",
        "AIに考えてもらうのでなく、考える材料を出してもらう",
        "例示・比較・要約・たとえ話を頼むのはよい、という趣旨",
    ], size=18, gap=0.16)
    # 右：小さな対比図（答え ↔ ヒント）
    person(s, 7.0, 3.15, 0.8)
    ai_icon(s, 8.85, 3.15, 0.75, fill=GRAY)
    line(s, 7.45, 2.95, 8.42, 2.95, color=NAVY, width=2, arrow_end=True)
    textbox(s, 7.3, 2.55, 1.3, 0.35, "ヒントを頼む", size=12, color=NAVY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    line(s, 8.42, 3.4, 7.45, 3.4, color=GRAY, width=2, arrow_end=True, dash=True)
    textbox(s, 7.3, 3.48, 1.3, 0.35, "材料", size=12, color=GRAY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    rrect(s, 6.45, 4.25, 2.95, 1.0, fill=LIGHT,
          paras=[[("答えを丸ごと", {"color": GRAY})], [("求めない", {"color": GRAY})]],
          size=16)
    rrect(s, 6.45, 5.45, 2.95, 1.0, fill=AMBER,
          paras=[[("考えるのは", {"bold": True})], [("自分", {"bold": True})]], size=16)


def study_card(s, x, y, w, h, head, blocks):
    rrect(s, x, y, w, h, fill=LIGHT, radius=0.15)
    textbox(s, x + 0.2, y + 0.12, w - 0.4, 0.7, head, size=15, bold=True,
            color=NAVY, anchor=MSO_ANCHOR.MIDDLE)
    yy = y + 0.95
    for b in blocks:
        if b[0] == "big":
            textbox(s, x + 0.25, yy, w - 0.5, 0.95, [b[1]], size=48, bold=True,
                    color=AMBER, margin=(0, 0, 0, 0), anchor=MSO_ANCHOR.MIDDLE)
            yy += 1.0
        else:
            yy = bullets(s, x + 0.25, yy, w - 0.45, [b[1]], size=18, gap=0.12)


def s08(prs):
    s = base_slide(prs, 8, P1, "研究の裏づけ：自分で問うと学びが深まる",
                   source="Rosenshine, Meister & Chapman (1996)；King (1992)", notes=(
        "問いの効果は学習研究でも示されています。質問づくりの指導を集めたレビューでは、標準化テストで効果量の"
        "中央値0.36でした。講義の研究では、1週間後の保持で自問群が有利でしたが、直後は要約群が上でした。"))
    study_card(s, 0.6, 1.7, 4.3, 4.85, "質問生成の指導\n（Rosenshine ほか 1996）", [
        ("txt", "質問づくりを指導すると、読解テストの成績が上がった"),
        ("big", [("0.36", {})]),
        ("txt", "標準化テストで効果量の中央値0.36（レビュー論文）"),
    ])
    study_card(s, 5.1, 1.7, 4.3, 4.85, "講義からの学習\n（King 1992）", [
        ("txt", "講義の学習：1週間後の保持で自問群が有利"),
        ("txt", "ただし、直後のテストでは要約群が上だった"),
    ])


def h_cards(s, items, y=1.9, h=3.6, size=20):
    n = len(items)
    g = 0.3
    w = (CW - 0.2 - g * (n - 1)) / n
    for i, it in enumerate(items):
        x = 0.6 + i * (w + g)
        rrect(s, x, y, w, h, fill=LIGHT, radius=0.15)
        num_circle(s, x + 0.3, y + 0.3, 0.8, i + 1, size=28)
        textbox(s, x + 0.25, y + 1.35, w - 0.5, h - 1.5, it, size=size, bold=False)


def s09(prs):
    s = base_slide(prs, 9, P1, "第1部まとめ",
                   source="西岡壱誠 2026（『東大式 問い力』・ダイヤモンド・オンライン記事）；Rosenshine et al. (1996)；King (1992)",
                   notes=(
        "第1部のまとめです。答えの質は問い方で変わる。答えではなく考える材料をもらう。そして自分で問う効果は"
        "研究でも支持されています。では、良い問いはどう組み立てるのか。第2部に進みます。"))
    h_cards(s, ["AIの答えの質は、問い方で変わる（本の趣旨）",
                "答えを丸ごと求めず、考える材料をもらう（別記事）",
                "自分で問いをつくる効果は、学習研究でも支持される"])


def s10(prs):
    s = base_slide(prs, 10, P2, "大きな問いと小さな問い",
                   source=SRC_BOOK + " 目次", notes=(
        "本の第2章は、大きな問いと小さな問いの使い分けがテーマです。私なりに整理すると、大きな問いは方向を決め、"
        "小さな問いは行動につながります。どちらかだけでなく、行き来することが大切です。"))
    y = bullets(s, 0.6, 1.7, 5.0, ["第2章「大きな問いと小さな問いを使いこなす」"],
                size=18, gap=0.3)
    tag(s, 0.6, y, "発表者の整理")
    bullets(s, 0.6, y + 0.5, 5.0, [
        "大きな問い：方向を決める。そのままでは答えにくい",
        "小さな問い：具体的で、答えや行動につながる",
        "2つを行き来するのがコツ",
    ], size=18, gap=0.18)
    # 図：大きな円と小さな円3つ
    bcx, bcy, bd = 7.65, 2.85, 1.9
    sy, sd = 5.45, 1.05
    xs = [6.3, 7.65, 9.0]
    for x in xs:
        line(s, bcx, bcy + bd / 2, x, sy - sd / 2, color=GRAY, width=2,
             arrow_start=True, arrow_end=True)
    shape(s, MSO_SHAPE.OVAL, bcx - bd / 2, bcy - bd / 2, bd, bd, fill=NAVY,
          paras=["大きな", "問い"], size=20, bold=True, color=WHITE)
    for x in xs:
        shape(s, MSO_SHAPE.OVAL, x - sd / 2, sy - sd / 2, sd, sd, fill=AMBER,
              paras=["小さな", "問い"], size=14, bold=True, color=NAVY,
              margin=(0, 0, 0, 0))
    textbox(s, 5.75, 3.9, 1.2, 0.35, "行き来する", size=12, color=GRAY,
            align=PP_ALIGN.RIGHT, margin=(0, 0, 0, 0))


def s11(prs):
    s = base_slide(prs, 11, P2, "大きな問いだけだと止まる理由", source=SRC_402696, notes=(
        "大きな問いをそのまま投げると、AIは一般論で返すしかありません。記事では、小さく分けると努力すべき点が"
        "見えてくるという趣旨が書かれています。これは人の頭でも同じだと私は考えています。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "大きな問いをそのまま聞くと、一般論が返りやすい",
        "小さな問いに分けると、努力すべき点が見えるという趣旨",
        {"text": "人の頭も同じで、大きな問いだけでは手が止まる", "chip": "発表者の解釈"},
    ], size=20, gap=0.06)
    # 左：大きな問いの壁の前で止まる人
    rrect(s, 0.7, 3.55, 4.0, 3.0, fill=LIGHT, radius=0.15)
    shape(s, MSO_SHAPE.RECTANGLE, 2.75, 3.8, 1.6, 2.5, fill=NAVY,
          paras=["大きな", "問い"], size=18, bold=True, color=WHITE)
    person(s, 1.65, 5.55, 0.75)
    textbox(s, 1.1, 4.25, 1.2, 0.6, "？", size=32, bold=True, color=GRAY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    textbox(s, 0.85, 6.05, 1.65, 0.4, "立ち止まる", size=14, color=GRAY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    # 右：小さな問いの階段を登る人
    rrect(s, 5.3, 3.55, 4.0, 3.0, fill=LIGHT, radius=0.15)
    sw_, sh_ = 1.05, 0.55
    for i in range(3):
        x = 5.6 + i * sw_
        top = 6.3 - (i + 1) * sh_
        shape(s, MSO_SHAPE.RECTANGLE, x, top, sw_, 6.3 - top, fill=AMBER,
              line=WHITE, line_w=1.5,
              paras=f"小さな問い{'①②③'[i]}", size=12, bold=True, color=NAVY,
              anchor=MSO_ANCHOR.TOP, margin=(0.02, 0.06, 0.02, 0))
    person(s, 5.6 + 2 * sw_ + sw_ / 2, 6.3 - 3 * sh_ - 0.45, 0.75)
    textbox(s, 5.45, 3.7, 2.2, 0.4, "一段ずつ進める", size=14, color=NAVY,
            margin=(0, 0, 0, 0))


def tree_box(s, x, y, w, h, paras, kind="branch", size=16):
    if kind == "root":
        return rrect(s, x, y, w, h, fill=NAVY, paras=paras, size=size, bold=True,
                     color=WHITE)
    if kind == "leaf":
        return rrect(s, x, y, w, h, fill=LIGHT, line=GRAY, line_w=1.25, dash=True,
                     paras=paras, size=14, color=GRAY)
    return rrect(s, x, y, w, h, fill=WHITE, line=AMBER, line_w=2.5, paras=paras,
                 size=size, color=NAVY)


def elbow(s, x1, y1, x2, y2, color=GRAY, width=1.75):
    """x1,y1 から x2,y2 への横→縦→横のカギ線（3本の直線）。"""
    mx = (x1 + x2) / 2
    line(s, x1, y1, mx, y1, color=color, width=width)
    line(s, mx, y1, mx, y2, color=color, width=width)
    line(s, mx, y2, x2, y2, color=color, width=width, arrow_end=True)


def s12(prs):
    s = base_slide(prs, 12, P2, "問いを分解する",
                   source="西岡壱誠『東大式 問い力』徳間書店, 2026 目次；ダイヤモンド・オンライン 2026年11月（記事402696）",
                   notes=(
        "本の第3章は、問いの分解がテーマです。抜粋記事では、結果が出ない理由を、どの分野か、同期と比べてどこか、"
        "に分ける例が紹介されています。具体的に答えられるところまで枝分かれさせるのがポイントです。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "第3章「問いを分解してAIをしつける」",
        "記事の例：結果が出ない理由を、分野と同期比較に分ける",
        "具体的に答えられるまで、枝分かれさせる",
    ], size=18, gap=0.04)
    ry, rh = 4.25, 1.5
    tree_box(s, 0.5, ry, 2.6, rh,
             [[("頑張っても結果が出ないのはなぜ？", {})],
              [("（言い換え）", {"size": 12, "bold": False, "color": LIGHT})]],
             kind="root", size=16)
    branches = [(3.45, "どの分野で結果が出ていない？"),
                (5.35, "同期と比べてどこが見劣りする？")]
    bx, bw, bh = 3.6, 3.55, 1.0
    for by, txt in branches:
        elbow(s, 3.1, ry + rh / 2, bx, by + bh / 2)
        tree_box(s, bx, by, bw, bh, txt, size=16)
        for k, ly in enumerate([by - 0.1, by + 0.6]):
            elbow(s, bx + bw, by + bh / 2, 7.6, ly + 0.25, width=1.25)
            tree_box(s, 7.6, ly, 1.9, 0.5, "さらに分ける", kind="leaf")


def s13(prs):
    s = base_slide(prs, 13, P2, "分解の例：仕事の生産性を上げるには？",
                   title_tags=["作例"],
                   source="作例は発表者作成／4型：西岡壱誠, ダイヤモンド・オンライン 2026年11月（『東大式 問い力』より抜粋, 記事402697）",
                   notes=(
        "これは私がつくった作例です。仕事の生産性を上げるには、という大きな問いを、記事の4型で分けてみました。"
        "具体、抽象、根拠、比較と分けるだけで、調べることや試すことがはっきりします。"))
    tag(s, 0.6, 1.62, "作例")
    textbox(s, 1.45, 1.55, 8.0, 0.45, "この例題は発表者が作成したもの", size=18,
            anchor=MSO_ANCHOR.MIDDLE)
    bullets(s, 0.6, 2.08, 8.8, ["分け方は、記事で紹介された4型を借りている"], size=18)
    rows = [("What・具体", "いちばん時間を使っている業務は何か？"),
            ("What・抽象", "それは量の問題か、質の問題か？"),
            ("Why・根拠", "なぜその業務に時間がかかるのか？"),
            ("Which・比較", "減らす・任せる・仕組み化のどれが効くか？")]
    top, bh, step = 2.75, 0.8, 0.96
    ry = top + (step * 3 + bh) / 2 - 0.9
    tree_box(s, 0.5, ry, 2.35, 1.8, ["仕事の生産性を", "上げるには？"], kind="root",
             size=18)
    for i, (head, q) in enumerate(rows):
        y = top + i * step
        elbow(s, 2.85, ry + 0.9, 3.35, y + bh / 2)
        tree_box(s, 3.35, y, 6.1, bh, None)
        rrect(s, 3.5, y + 0.2, 1.75, 0.4, radius=0.2, fill=AMBER, paras=head,
              size=14, bold=True, color=NAVY, margin=(0, 0, 0, 0))
        textbox(s, 5.35, y + 0.05, 4.05, bh - 0.1, q, size=16,
                anchor=MSO_ANCHOR.MIDDLE)


def s14(prs):
    s = base_slide(prs, 14, P2, "閉じた問いと開いた問い",
                   source="ロススタイン＆サンタナ（2015）『たった一つを変えるだけ』新評論／例は発表者の作例",
                   notes=(
        "問いには、はいかいいえで答えられる閉じた問いと、説明を求める開いた問いがあります。質問づくりの技法QFTでは、"
        "両方を分類し、互いに書き換える練習をします。どちらが良いかではなく、使い分けが大切です。"))
    cols = [(0.6, "閉じた問い", "はい／いいえ、または一語で答えられる"),
            (5.8, "開いた問い", "説明や理由を求める")]
    cw = 3.6
    for x, head, body in cols:
        shape(s, MSO_SHAPE.RECTANGLE, x, 1.7, cw, 0.6, fill=NAVY, paras=head,
              size=20, bold=True, color=WHITE)
        shape(s, MSO_SHAPE.RECTANGLE, x, 2.3, cw, 1.55, fill=WHITE, line=NAVY,
              line_w=1.5, paras=body, size=18)
    line(s, 4.4, 2.85, 5.6, 2.85, color=AMBER, width=3.5, arrow_end=True,
         arrow_start=True)
    textbox(s, 4.25, 3.0, 1.5, 0.4, "書き換え", size=14, bold=True,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    bullets(s, 0.6, 4.1, 8.8, ["質問づくりの技法QFTでは、両者を分類し書き換える"],
            size=20)
    tag(s, 0.6, 4.95, "作例")
    rrect(s, 0.6, 5.4, cw, 1.05, fill=LIGHT,
          paras=[[("閉じた：", {"bold": True}), ("期限に間に合う？", {})]], size=16)
    line(s, 4.4, 5.92, 5.6, 5.92, color=GRAY, width=2, arrow_end=True)
    rrect(s, 5.8, 5.4, cw, 1.05, fill=WHITE, line=AMBER, line_w=2.5,
          paras=[[("開いた：", {"bold": True}), ("何があれば期限に間に合う？", {})]],
          size=16)


def v_cards(s, items, y=1.75, h=1.4, step=1.6, size=20):
    """番号付きカードを縦に並べる。items: dict(text, chip, icon)"""
    for i, it in enumerate(items):
        yy = y + i * step
        rrect(s, 0.6, yy, 8.8, h, fill=LIGHT, radius=0.15)
        num_circle(s, 0.85, yy + (h - 0.75) / 2, 0.75, i + 1, size=26)
        right = 9.2
        if it.get("chip"):
            w = tag(s, right, yy + (h - 0.33) / 2, it["chip"], right_align=True)
            right -= w + 0.15
        if it.get("icon"):
            right -= 1.0
            it["icon"](s, right + 0.1, yy + (h - 0.8) / 2)
            right -= 0.1
        textbox(s, 1.85, yy + 0.1, right - 1.85, h - 0.2, it["text"], size=size,
                anchor=MSO_ANCHOR.MIDDLE)


def icon_2x2(s, x, y):
    c = 0.36
    for i in range(4):
        shape(s, MSO_SHAPE.RECTANGLE, x + (i % 2) * (c + 0.06), y + (i // 2) * (c + 0.06),
              c, c, fill=WHITE, line=AMBER, line_w=2)


def icon_q4(s, x, y):
    d = 0.38
    for i in range(4):
        shape(s, MSO_SHAPE.OVAL, x + (i % 2) * (d + 0.05), y + (i // 2) * (d + 0.05),
              d, d, fill=AMBER, paras="？", size=12, bold=True, color=NAVY,
              margin=(0, 0, 0, 0))


def s15(prs):
    s = base_slide(prs, 15, P2, "第2部まとめ",
                   source="西岡壱誠 2026（ダイヤモンド・オンライン記事402697）；ロススタイン＆サンタナ（2015）",
                   notes=(
        "第2部のまとめです。大きな問いは方向、小さな問いは行動。分けるときは4型が使えます。閉じた問いと開いた問いも"
        "書き換えられます。ここからは、その問いを自分に向ける話に進みます。"))
    v_cards(s, [
        {"text": "大きな問いは方向、小さな問いは行動", "chip": "発表者の整理"},
        {"text": "分解の型：What具体／What抽象／Why根拠／Which比較", "icon": icon_2x2},
        {"text": "閉じた問いと開いた問いを、目的に応じて書き換える"},
    ])


def s16(prs):
    s = base_slide(prs, 16, P3, "なぜ自分への問いなのか",
                   source="Flavell (1979)；西岡壱誠, ダイヤモンド・オンライン 2026年11月（『東大式 問い力』より抜粋, 記事402695）",
                   notes=(
        "自分の考えを点検する働きを、心理学ではメタ認知と呼びます。本の抜粋記事では、同じ会議でも成果に差がつくのは、"
        "頭の中で立てている問いの違いだという趣旨でした。自分への問いはその道具だと考えます。"))
    y = bullets(s, 0.6, 1.7, 5.3, [
        "メタ認知＝認知についての認知（Flavell 1979）",
        "自分の理解や記憶の状態を点検し、調整する働き",
        "会議で差がつくのは、頭の中で立てる問いだという趣旨",
        "自分への問いは、メタ認知の道具",
    ], size=18, gap=0.16)
    tag(s, 0.92, y - 0.05, "発表者の解釈")
    # 頭のシルエット
    hx, hy, hd = 6.35, 3.15, 2.5
    shape(s, MSO_SHAPE.ROUNDED_RECTANGLE, hx + 0.2, hy + hd - 0.15, hd - 0.4, 0.9,
          fill=NAVY)
    shape(s, MSO_SHAPE.OVAL, hx, hy, hd, hd, fill=NAVY)
    for i, t in enumerate(["理解", "記憶", "考え"]):
        rrect(s, hx + 0.45 + (i % 2) * 0.85, hy + 0.55 + i * 0.5, 0.75, 0.4,
              fill=GRAY, paras=t, size=12, color=WHITE, margin=(0, 0, 0, 0))
    b = shape(s, MSO_SHAPE.OVAL_CALLOUT, hx + 1.45, 1.6, 1.25, 0.95, fill=AMBER,
              paras="？", size=30, bold=True, color=NAVY, margin=(0, 0, 0, 0))
    b.adjustments[0] = -0.35
    b.adjustments[1] = 0.85


def s17(prs):
    s = base_slide(prs, 17, P3, "自分に説明し、自分に問う研究",
                   source="Chi, de Leeuw, Chiu & LaVancher (1994)；King (1992)", notes=(
        "自分に説明させるだけで理解が深まった研究があります。1文ごとに自己説明を促された生徒は、2回読んだ生徒より"
        "伸びました。講義の研究では、自問は1週間後の保持で有利でしたが、直後は要約が上でした。"))
    x, y, w, h = 0.6, 1.7, 4.3, 4.85
    rrect(s, x, y, w, h, fill=LIGHT, radius=0.15)
    textbox(s, x + 0.2, y + 0.12, w - 0.4, 0.7, "自己説明\n（Chi ほか 1994）", size=15,
            bold=True, anchor=MSO_ANCHOR.MIDDLE)
    textbox(s, x + 0.25, y + 0.95, w - 0.5, 0.9,
            [[("14人", {"size": 40, "bold": True, "color": AMBER}),
              ("  vs  ", {"size": 18, "color": GRAY}),
              ("10人", {"size": 40, "bold": True, "color": AMBER})]],
            margin=(0, 0, 0, 0), anchor=MSO_ANCHOR.MIDDLE)
    bullets(s, x + 0.25, y + 2.0, w - 0.45, [
        {"runs": ["1文ごとに自分に説明するよう促された中学生",
                  ("14人", {"color": AMBER, "bold": True})]},
        {"runs": ["文章を2回読んだ", ("10人", {"color": AMBER, "bold": True}),
                  "より、理解の伸びが大きかった"]},
    ], size=18, gap=0.15)
    study_card(s, 5.1, 1.7, 4.3, 4.85, "自問\n（King 1992）", [
        ("txt", "講義の自問群：1週間後の保持で要約群をやや上回る"),
        ("txt", "ただし、直後のテストでは要約群が上だった"),
    ])


def s18(prs):
    s = base_slide(prs, 18, P3, "思考を整理する5つの自問", title_tags=["発表者の整理"],
                   source="発表者の整理（参考：安斎・塩瀬 2020『問いのデザイン』；西岡壱誠, ダイヤモンド・オンライン 2026（『東大式インプット大全』より））",
                   notes=(
        "ここからは私の整理です。目的、現状、原因、選択肢、次の一歩の5つを順に自分に問います。目的の問いは課題を"
        "正しく設定する発想に、次の一歩は最初の一歩だけ考える発想に近いものです。"))
    bullets(s, 0.6, 1.75, 3.45, [
        "5つの型そのものは資料にない",
        "目的の問いは、解くべき課題を定める発想に近い",
        "次の一歩は、最初の一歩だけ考える発想に近い",
    ], size=18, gap=0.3)
    items = [("目的", "そもそも何を達成したい？"), ("現状", "いま何が起きている？"),
             ("原因", "なぜそうなっている？"), ("選択肢", "ほかにどんな手がある？"),
             ("次の一歩", "まず何をする？")]
    cx, cy, r, d = 6.85, 4.25, 1.8, 1.75
    pts = []
    for i in range(5):
        th = math.radians(72 * i)
        pts.append((cx + r * math.sin(th), cy - r * math.cos(th)))
    # 右回りの矢印（円の間）
    for i in range(5):
        (x1, y1), (x2, y2) = pts[i], pts[(i + 1) % 5]
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy)
        ux, uy = dx / L, dy / L
        off = d / 2 + 0.05
        line(s, x1 + ux * off, y1 + uy * off, x2 - ux * off, y2 - uy * off,
             color=GRAY, width=2.25, arrow_end=True)
    for (px, py), (head, q) in zip(pts, items):
        shape(s, MSO_SHAPE.OVAL, px - d / 2, py - d / 2, d, d, fill=WHITE, line=NAVY,
              line_w=2, paras=[[(head, {"color": AMBER, "bold": True, "size": 15})],
                               [(q, {"size": 13})]], size=13,
              margin=(0.03, 0.02, 0.03, 0.02))
    t = tag(s, cx, cy - 0.17, "発表者の整理")
    s.shapes[-1].left = Inches(cx - t / 2)


def s19(prs):
    s = base_slide(prs, 19, P3, "なぜ？を重ねる",
                   source="トヨタ生産方式（大野耐一, 1978）で知られる手法として紹介／例は発表者の作例",
                   notes=(
        "原因を探る問いの代表が、トヨタ生産方式で知られるなぜを5回です。表面の原因で止めず、なぜを重ねます。"
        "私の補足ですが、大事なのは回数より、自分で手を打てる原因まで届くかどうかです。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "トヨタ生産方式で知られる『なぜを5回』",
        "表面の原因で止めず、なぜ？を重ねて真因を探す",
        {"text": "回数より、手を打てる原因に届くかが大事", "chip": "発表者の補足"},
    ], size=18, gap=0.04)
    tag(s, 0.6, 3.3, "作例")
    steps = [(None, "報告書の提出が遅れた"),
             ("なぜ？", "数字の確認待ちだった"),
             ("なぜ？", "確認先が決まっていなかった"),
             ("なぜ？", "担当の割り振りが口頭だけだった")]
    y0, h, step, ind, w = 3.8, 0.6, 0.72, 0.5, 5.0
    for i, (why, t) in enumerate(steps):
        x = 0.6 + i * ind
        y = y0 + i * step
        last = i == len(steps) - 1
        runs = []
        if why:
            runs.append((why + " → ", {"bold": True, "color": NAVY if last else AMBER}))
        runs.append((t, {}))
        rrect(s, x, y, w, h, fill=AMBER if last else WHITE,
              line=AMBER if last else NAVY, line_w=1.5, paras=[runs], size=16,
              align=PP_ALIGN.LEFT, margin=(0.15, 0.02, 0.1, 0.02),
              bold=last)
    lx = 0.6 + 3 * ind + w + 0.15
    ly = y0 + 3 * step
    line(s, lx + 0.5, ly + h / 2, lx, ly + h / 2, color=AMBER, width=2.5,
         arrow_end=True)
    textbox(s, lx + 0.6, ly - 0.08, 9.5 - lx - 0.6, 0.75, ["手を打てる", "原因"],
            size=15, bold=True, color=NAVY, anchor=MSO_ANCHOR.MIDDLE,
            margin=(0, 0, 0, 0))


def table_grid(s, x, y, col_ws, rows, row_hs, styles):
    """図形で作る表。rows: セル（paras）の2次元配列。styles(r, c) -> dict"""
    yy = y
    for r, row in enumerate(rows):
        xx = x
        for c, cell in enumerate(row):
            st = dict(fill=WHITE, line=GRAY, line_w=1, size=16, color=NAVY,
                      align=PP_ALIGN.LEFT, margin=(0.12, 0.03, 0.1, 0.03))
            st.update(styles(r, c))
            shape(s, MSO_SHAPE.RECTANGLE, xx, yy, col_ws[c], row_hs[r], paras=cell, **st)
            xx += col_ws[c]
        yy += row_hs[r]
    return yy


def s20(prs):
    s = base_slide(prs, 20, P3, "前提を問う",
                   source="バーガー（2016）『Q思考』ダイヤモンド社 目次・解説の趣旨／例は発表者の作例",
                   notes=(
        "なぜ？は原因だけでなく、前提を見直す問いにもなります。『Q思考』は、なぜ、もし、どうすればの流れで問いを"
        "深めると紹介されています。自分は何を前提にしているかと問うと、選択肢が広がります。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "なぜ？は、当たり前になった前提を見直す問い",
        "もし〜だったら？で、前提を外して考える",
        "自分は何を前提にしている？と自問する（発表者）",
    ], size=20, gap=0.06)
    tag(s, 0.6, 3.45, "作例")
    rows = [["いまの前提", "問い直し"],
            ["定例会議は毎週必要", "なくしたら何が困る？"],
            ["資料は完璧にしてから出す", "もし半分で見せたら？"]]

    def st(r, c):
        if r == 0:
            return dict(fill=NAVY if c == 0 else AMBER, color=WHITE if c == 0 else NAVY,
                        bold=True, size=18, line=WHITE)
        return dict(fill=LIGHT if c == 0 else WHITE, size=18,
                    bold=(c == 1), line=GRAY,
                    margin=(0.45 if c == 1 else 0.15, 0.03, 0.1, 0.03))
    table_grid(s, 0.6, 3.95, [4.4, 4.4], rows, [0.6, 0.95, 0.95], st)
    for yy in (4.55 + 0.95 / 2, 5.5 + 0.95 / 2):
        shape(s, MSO_SHAPE.RIGHT_ARROW, 4.8, yy - 0.17, 0.42, 0.34, fill=AMBER)


def s21(prs):
    s = base_slide(prs, 21, P3, "どうすれば〜できるか？で前に進む",
                   source="バーガー（2016）『Q思考』ダイヤモンド社 目次・出版社紹介", notes=(
        "『Q思考』では、なぜ、もし、どうすれば、の3つのアプローチが示されています。どうすれば〜できるかは、"
        "行動に落とす問いです。なぜできないのかと責める問いを、どうすればと言い換えるだけで前に進めます。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "『Q思考』は、なぜ？／もし？／どうすれば？の3段で整理",
        "どうすれば〜できるか？は、行動に落とすための問い",
        "責める問いを、前に進む問いに言い換える",
    ], size=20, gap=0.06)
    steps = [("なぜ？", "前提を疑う"), ("もし〜だったら？", "発想を広げる"),
             ("どうすれば？", "実行へ")]
    x, w = 0.6, 3.05
    for i, (h, sub) in enumerate(steps):
        last = i == 2
        sh = shape(s, MSO_SHAPE.PENTAGON if i < 2 else MSO_SHAPE.PENTAGON,
                   x + i * (w - 0.1), 3.45, w, 1.35,
                   fill=AMBER if last else NAVY,
                   paras=[[(h, {"bold": True, "size": 20})],
                          [("（" + sub + "）", {"size": 15})]],
                   color=NAVY if last else WHITE, size=18,
                   margin=(0.1, 0.02, 0.35, 0.02))
        sh.adjustments[0] = 0.3
        if i:
            sh.line.color.rgb = WHITE
            sh.line.width = Pt(2.5)
    tag(s, 0.6, 5.2, "作例")
    rrect(s, 0.6, 5.65, 3.7, 0.85, fill=LIGHT, paras="なぜ残業が減らない？", size=16,
          color=NAVY)
    line(s, 4.45, 6.07, 5.35, 6.07, color=AMBER, width=3, arrow_end=True)
    rrect(s, 5.5, 5.65, 3.9, 0.85, fill=WHITE, line=AMBER, line_w=2.5,
          paras="どうすれば定時に終えられる？", size=16, bold=True)


def s22(prs):
    s = base_slide(prs, 22, P3, "第3部まとめ",
                   source="Flavell (1979)；Chi et al. (1994)；King (1992)；バーガー（2016）",
                   notes=(
        "第3部のまとめです。自分への問いは考えを点検する道具で、研究でも理解や保持を助けることが示されています。"
        "5つの自問、なぜ、前提、どうすれば。ここからは、この自問をAIとの対話にどうつなぐかです。"))
    v_cards(s, [
        {"text": "自分への問いは、メタ認知の道具", "chip": "発表者の解釈"},
        {"text": "自己説明・自問は、理解や保持を助ける研究がある"},
        {"text": "5つの自問、なぜ？、前提、どうすれば？を使い分ける", "icon": icon_q4},
    ])


def s23(prs):
    s = base_slide(prs, 23, P4, "AIをしつける＝渡す前に自分で整理",
                   source="西岡壱誠『東大式 問い力』徳間書店, 2026 目次；ダイヤモンド・オンライン 2026年11月（記事402695）",
                   notes=(
        "本のタイトルにある、AIをしつけるとはどういうことか。抜粋記事では、会議の後に考えを整理してからAIに相談する"
        "流れが描かれています。私は、渡す前に目的・現状・知りたいことを書き出すことだと整理しています。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "第3章「問いを分解してAIをしつける」",
        "会議の後、考えを整理してからAIに相談する流れ（記事）",
        {"text": "渡す前に、目的・現状・知りたいことを書き出す", "chip": "発表者の整理"},
    ], size=18, gap=0.04)
    y, h = 3.75, 2.5
    shape(s, MSO_SHAPE.CLOUD, 0.55, y + 0.15, 2.6, 2.2, fill=LIGHT, line=GRAY,
          line_w=1.5, paras=[[("頭の中", {"bold": True})], [("（もやもや）", {"size": 14,
                                                                        "color": GRAY})]],
          size=18)
    shape(s, MSO_SHAPE.RIGHT_ARROW, 3.25, y + h / 2 - 0.22, 0.55, 0.44, fill=GRAY)
    rrect(s, 3.9, y, 2.85, h, fill=AMBER, radius=0.15,
          paras=[[("メモ", {"bold": True, "size": 20})],
                 [("自問で整理", {"size": 15, "bold": True})],
                 [("・目的", {"size": 15})], [("・現状", {"size": 15})],
                 [("・知りたいこと", {"size": 15})]], size=15)
    shape(s, MSO_SHAPE.RIGHT_ARROW, 6.85, y + h / 2 - 0.22, 0.55, 0.44, fill=GRAY)
    rrect(s, 7.5, y + 0.4, 1.95, h - 0.8, fill=NAVY, radius=0.15,
          paras=["AIへの", "問い"], size=18, bold=True, color=WHITE)


def s24(prs):
    s = base_slide(prs, 24, P4, "自問 → AIへの問い → 答えの検証",
                   source="Lee et al. (2025) CHI '25（自己申告の調査、相関）", notes=(
        "知識労働者への調査では、AIへの信頼が高いほど批判的思考が少ない傾向がありました。ただし自己申告で、相関です。"
        "AI時代の考える仕事は、答えの検証へ移ります。自問、問い、検証の循環を回しましょう。"))
    y = bullets(s, 0.6, 1.75, 4.6, [
        "知識労働者319人の調査（自己申告・相関の研究）",
        "AIへの信頼が高い人ほど、批判的思考が少ない傾向",
        "批判的思考の中身は、検証・統合・管理へ移る",
        "循環を回す主役は自分",
    ], size=18, gap=0.16)
    tag(s, 0.92, y - 0.05, "発表者の解釈")
    nodes = [(7.4, 2.6, "①", "自問で整理", False),
             (8.55, 5.15, "②", "AIに問う", False),
             (6.25, 5.15, "③", "答えを検証", True)]
    d = 1.8
    for i in range(3):
        x1, y1 = nodes[i][:2]
        x2, y2 = nodes[(i + 1) % 3][:2]
        dx, dy = x2 - x1, y2 - y1
        L = math.hypot(dx, dy)
        ux, uy = dx / L, dy / L
        off = d / 2 + 0.08
        line(s, x1 + ux * off, y1 + uy * off, x2 - ux * off, y2 - uy * off,
             color=GRAY, width=2.5, arrow_end=True)
    for x, y_, n, t, hl in nodes:
        shape(s, MSO_SHAPE.OVAL, x - d / 2, y_ - d / 2, d, d,
              fill=AMBER if hl else WHITE, line=AMBER if hl else NAVY, line_w=2,
              paras=[[(n, {"bold": True, "size": 18})], [(t, {"bold": True})]],
              size=15, margin=(0.0, 0, 0.0, 0))
    textbox(s, 6.95, 3.85, 0.9, 0.7, ["右回りに", "回す"], size=14, color=GRAY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))


def s25(prs):
    s = base_slide(prs, 25, P4, "ビフォーアフター：漠然とした問い → 分解した問い",
                   source="西岡壱誠, ダイヤモンド・オンライン 2026（記事402696・402697は『東大式 問い力』より、記事400661は『東大式インプット大全』より）／最下段は発表者の作例",
                   notes=(
        "ビフォーアフターです。上の2つは本の抜粋記事、3つ目は別の本の記事、最下段は私の作例です。どれも、"
        "漠然と丸投げするのではなく、自分で分けてから聞いています。問いを変えると返ってくる答えが変わります。"))
    bullets(s, 0.6, 1.55, 8.8, ["左は漠然とした問い、右は分解した問い",
                                "最下段は発表者の作例"], size=18, gap=0.0)
    rows = [["Before", "After", "出典"],
            ["結果が出ない理由を漠然と聞く", "どの分野で、同期とどこが違うかを聞く",
             "記事402696"],
            ["上司との関係を漠然と相談", "まず具体的にどんな行動に表れているかを聞く",
             "記事402697"],
            ["答えを丸ごと求める", "最初の一歩のヒントだけ頼む",
             "記事400661（『東大式インプット大全』より）"],
            ["企画書を良くして", "目的と読み手を示し、弱点を3つ挙げてもらう", ""]]
    cws = [2.85, 3.75, 2.2]

    def st(r, c):
        if r == 0:
            return dict(fill=[LIGHT, AMBER, WHITE][c], color=[GRAY, NAVY, GRAY][c],
                        bold=True, size=16, line=GRAY)
        d = dict(size=15, line=GRAY, anchor=MSO_ANCHOR.MIDDLE)
        if c == 0:
            d.update(color=blend(GRAY, NAVY, 0.35), fill=LIGHT)
        if c == 1:
            d.update(bold=True)
        if c == 2:
            d.update(size=12, color=GRAY)
        return d
    table_grid(s, 0.6, 2.6, cws, rows, [0.5, 0.88, 0.88, 0.88, 0.88], st)
    # 最下段の出典セルに【作例】タグ
    tag(s, 0.6 + cws[0] + cws[1] + 0.15, 2.6 + 0.5 + 3 * 0.88 + 0.27, "作例")


def s26(prs):
    s = base_slide(prs, 26, P4, "脳を鍛えて、AIを育てる",
                   source="西岡壱誠『東大式 問い力』2026 目次；ダイヤモンド・オンライン 2026（『東大式インプット大全』より）；Lee et al. (2025)",
                   notes=(
        "本の最終章は、脳を鍛えてAIを育てるがテーマです。別の記事では、AIには考える材料を出してもらうという趣旨でした。"
        "調査でも、自分に自信がある人ほど批判的思考が多い傾向がありました。主役は自分です。"))
    bullets(s, 0.6, 1.6, 8.8, [
        "第4章「脳を鍛えてAIを最強のビジネスパートナーに育てる」",
        "考えてもらうのでなく、考える材料を出してもらう（別記事）",
        "自分への自信が高い人ほど、批判的思考が多い（相関）",
        {"text": "考える主役は自分", "chip": "発表者の解釈"},
    ], size=18, gap=0.04)
    pcx, cy = 3.2, 5.15
    person(s, pcx, cy, 2.0, size=44)
    ai_icon(s, 7.3, cy, 1.1, fill=GRAY, size=26)
    line(s, 4.35, cy - 0.3, 6.6, cy - 0.3, color=NAVY, width=3, arrow_end=True)
    textbox(s, 4.4, cy - 0.85, 2.2, 0.45, "問い", size=16, bold=True,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))
    line(s, 6.6, cy + 0.3, 4.35, cy + 0.3, color=AMBER, width=3, arrow_end=True,
         dash=True)
    textbox(s, 4.4, cy + 0.4, 2.2, 0.45, "材料", size=16, bold=True, color=NAVY,
            align=PP_ALIGN.CENTER, margin=(0, 0, 0, 0))


def s27(prs):
    s = base_slide(prs, 27, P_PRAC, "明日からできる3つの習慣", title_tags=["発表者のまとめ"],
                   source="西岡壱誠, ダイヤモンド・オンライン 2026（記事402696；記事400661は『東大式インプット大全』より）；ロススタイン＆サンタナ（2015）",
                   notes=(
        "明日からの習慣を3つにまとめました。聞く前に3つに分ける。答えの前にヒントを頼む。問いを出し切ってから選ぶ。"
        "全部でなくて構いません。まず1つ、明日のAIへの質問で試してみてください。"))
    v_cards(s, [
        {"text": "AIに聞く前に、問いを3つの小さな問いに分ける"},
        {"text": "答えの前に、ヒントや考える材料を頼む"},
        {"text": "問いを出し切ってから、大事な問いを選ぶ"},
    ], y=1.75, h=1.45, step=1.65, size=22)


def s28(prs):
    s = base_slide(prs, 28, P_PRAC, "ワーク：今の悩みを3つの小さな問いに",
                   source="ロススタイン＆サンタナ（2015）『たった一つを変えるだけ』の手順を参考；西岡壱誠, ダイヤモンド・オンライン 2026（記事402696）",
                   notes=(
        "では実際にやってみましょう。今の悩みを1つ書き、小さな問いを評価せずにたくさん出します。そこから大事な3つを"
        "選び、理由も書いてください。質問づくりの技法QFTの手順を参考にしています。"))
    # タイマー
    shape(s, MSO_SHAPE.RECTANGLE, 8.92, 0.2, 0.22, 0.14, fill=NAVY)
    shape(s, MSO_SHAPE.OVAL, 8.6, 0.32, 0.86, 0.86, fill=WHITE, line=NAVY, line_w=2.5,
          paras=[[("計", {"size": 10}), ("8", {"size": 18, "bold": True}),
                  ("分", {"size": 10})]], size=12, margin=(0, 0, 0, 0))
    steps = ["① 今の悩みを、大きな問いとして1つ書く（1分）",
             "② 小さな問いを思いつくだけ出す。評価しない（3分）",
             "③ 大事な3つを選び、選んだ理由を書く（2分）",
             "④ 隣の人と共有する（2分）"]
    y = 1.75
    for t in steps:
        n = est_lines(t, 18, 3.75)
        hh = n * line_h(18) + 0.2
        rrect(s, 0.6, y, 4.0, hh, fill=LIGHT, radius=0.1)
        textbox(s, 0.7, y + 0.05, 3.85, hh - 0.1, t, size=18, anchor=MSO_ANCHOR.MIDDLE)
        y += hh + 0.15
    # ワークシート
    rrect(s, 4.95, 1.75, 4.5, 4.8, fill=WHITE, line=GRAY, line_w=1, radius=0.1)
    rrect(s, 5.2, 2.0, 4.0, 1.3, fill=WHITE, line=NAVY, line_w=2.5,
          paras=[[("大きな問い", {"bold": True, "size": 16})],
                 [("＿＿＿＿＿＿＿＿＿", {"size": 14, "color": GRAY})]], size=16,
          anchor=MSO_ANCHOR.TOP)
    bw = 1.2
    xs = [5.2, 5.2 + 1.4, 5.2 + 2.8]
    for i, x in enumerate(xs):
        line(s, 7.2, 3.3, x + bw / 2, 4.4, color=GRAY, width=1.75)
        rrect(s, x, 4.4, bw, 1.9, fill=WHITE, line=AMBER, line_w=2.5,
              paras=[[("小さな", {"bold": True})], [("問い" + "①②③"[i], {"bold": True})]],
              size=14, anchor=MSO_ANCHOR.TOP, margin=(0.04, 0.1, 0.04, 0))


def s29(prs):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    textbox(s, ML, 0.25, 5.5, 0.32, P_SUM, size=12, color=GRAY, margin=(0, 0, 0, 0),
            anchor=MSO_ANCHOR.MIDDLE)
    textbox(s, ML, 0.6, CW, 0.85, "まとめ：問いの価値", size=28, bold=True,
            margin=(0, 0, 0, 0), anchor=MSO_ANCHOR.MIDDLE)
    pts = ["答えが速い時代、価値は問いの側にある",
           "大きな問いは、小さく分けると動き出す",
           "自分への問いで整理し、AIの答えは自分で確かめる"]
    y = 1.85
    for p in pts:
        shape(s, MSO_SHAPE.OVAL, 0.75, y + 0.1, 0.75, 0.75, fill=AMBER, paras="？",
              size=26, bold=True, color=NAVY, margin=(0, 0, 0, 0))
        textbox(s, 1.8, y, 7.7, 0.95, p, size=22, bold=True,
                anchor=MSO_ANCHOR.MIDDLE)
        y += 1.3
    # 下部の濃紺の帯
    shape(s, MSO_SHAPE.RECTANGLE, 0, 5.85, SW, SH - 5.85, fill=NAVY)
    textbox(s, ML, 6.0, 6.0, 0.9, [[("問い", {"color": AMBER}), ("の価値", {})]],
            size=36, bold=True, color=WHITE, margin=(0, 0, 0, 0),
            anchor=MSO_ANCHOR.MIDDLE)
    textbox(s, 6.6, 6.0, 2.9, 0.4, "〜自分への問いで思考を整理する", size=12,
            color=LIGHT, align=PP_ALIGN.RIGHT, margin=(0, 0, 0, 0))
    textbox(s, ML, 6.78, 8.25, 0.52, "本日の各スライドの出典に同じ（#30 参照）", size=9,
            color=LIGHT, align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.BOTTOM,
            margin=(0, 0, 0, 0))
    textbox(s, 8.95, 6.98, 0.55, 0.3, "29", size=10, color=LIGHT, align=PP_ALIGN.RIGHT,
            anchor=MSO_ANCHOR.BOTTOM, margin=(0, 0, 0, 0))
    s.notes_slide.notes_text_frame.text = (
        "最後にまとめです。答えが速い時代だからこそ、価値は問いの側にあります。大きな問いは小さく分ける。"
        "そして自分への問いで整理し、AIの答えは自分で確かめる。今日はありがとうございました。")


def ref_runs(text):
    """*イタリック* 記法を run に分解する。"""
    runs = []
    for i, part in enumerate(re.split(r"\*", text)):
        if part:
            runs.append((part, {"italic": i % 2 == 1}))
    return runs


REF_BOOKS = [
    "西岡壱誠（2026）『東大式 問い力 AIのしつけ方』徳間書店",
    "安斎勇樹・塩瀬隆之（2020）『問いのデザイン――創造的対話のファシリテーション』学芸出版社",
    "ロススタイン, D.・サンタナ, R.（2015）『たった一つを変えるだけ――クラスも教師も自立する「質問づくり」』吉田新一郎訳, 新評論",
    "大野耐一（1978）『トヨタ生産方式――脱規模の経営をめざして』ダイヤモンド社",
    "バーガー, W.（2016）『Q思考――シンプルな問いで本質をつかむ思考法』鈴木立哉訳, ダイヤモンド社",
]
REF_ARTICLES = [
    "西岡壱誠（2026年11月）「頑張っているのに結果が出ないのはなぜ？」とChatGPTに聞いても成果を出せないワケ（『東大式 問い力』より抜粋）https://diamond.jp/articles/-/402696",
    "西岡壱誠（2026年11月）そりゃ成果が出るわ…仕事ができる人が会議の後でChatGPTに聞いていること（『東大式 問い力』より抜粋）https://diamond.jp/articles/-/402695",
    "西岡壱誠（2026年11月16日）「上司に嫌われているかも…」→ChatGPTに相談したら、思いもよらない答えが返ってきた（『東大式 問い力』より抜粋）https://diamond.jp/articles/-/402697",
    "西岡壱誠（2026年10月13日）東大生は生成AIに「答えを教えて」と言わない。では何を聞く？考える力を伸ばす「すごい質問」（『東大式インプット大全』アスコム より抜粋）https://diamond.jp/articles/-/400661",
]
REF_PAPERS = [
    "Chi, M. T. H., de Leeuw, N., Chiu, M.-H., & LaVancher, C. (1994). Eliciting self-explanations improves understanding. *Cognitive Science, 18*(3), 439–477. https://doi.org/10.1207/s15516709cog1803_3",
    "Flavell, J. H. (1979). Metacognition and cognitive monitoring: A new area of cognitive–developmental inquiry. *American Psychologist, 34*(10), 906–911. https://doi.org/10.1037/0003-066X.34.10.906",
    "King, A. (1992). Comparison of self-questioning, summarizing, and notetaking-review as strategies for learning from lectures. *American Educational Research Journal, 29*(2), 303–323. https://doi.org/10.3102/00028312029002303",
    "Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N. (2025). The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers. In *Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems (CHI '25)*, Article 1121, 1–22. ACM. https://doi.org/10.1145/3706598.3713778",
    "Rosenshine, B., Meister, C., & Chapman, S. (1996). Teaching students to generate questions: A review of the intervention studies. *Review of Educational Research, 66*(2), 181–221. https://doi.org/10.3102/00346543066002181",
]
REF_SIZE = 9


def ref_column(s, x, y, w, h, groups, size=REF_SIZE):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.auto_size = None
    for m in ("margin_left", "margin_right", "margin_top", "margin_bottom"):
        setattr(tf, m, 0)
    first = True
    for head, entries in groups:
        p = tf.paragraphs[0] if first else tf.add_paragraph()
        if not first:
            p.space_before = Pt(8)
        first = False
        p.space_after = Pt(3)
        r = p.add_run()
        r.text = head
        set_run_font(r, size + 2, AMBER, bold=True)
        for e in entries:
            p = tf.add_paragraph()
            p.space_after = Pt(3)
            # ぶら下げインデント
            pPr = p._p.get_or_add_pPr()
            pPr.set("marL", str(Inches(0.15)))
            pPr.set("indent", str(-Inches(0.15)))
            for txt, o in [("・", {})] + ref_runs(e):
                r = p.add_run()
                r.text = txt
                set_run_font(r, size, NAVY, italic=o.get("italic", False))
    return tb


def s30(prs):
    s = base_slide(prs, 30, P_REF, "参考文献", notes=(
        "参考文献です。中心資料は西岡壱誠さんの新刊と、その抜粋記事です。#7 と #25 の一部で使った記事は、"
        "同じ著者の別の本からの抜粋です。研究の数値は各論文の抄録にもとづいています。"))
    ref_column(s, 0.5, 1.55, 4.35, 5.25,
               [("【書籍】", REF_BOOKS), ("【記事】（ダイヤモンド・オンライン）", REF_ARTICLES)])
    ref_column(s, 5.15, 1.55, 4.35, 5.25, [("【論文】", REF_PAPERS)])


SLIDES = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15,
          s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27, s28, s29, s30]


def main():
    prs = Presentation()
    prs.slide_width = Inches(SW)
    prs.slide_height = Inches(SH)
    for fn in SLIDES:
        fn(prs)
    prs.core_properties.title = "問いの価値〜自分への問いで思考を整理する"
    prs.core_properties.author = ""
    prs.save(OUT)
    print("saved:", OUT, "slides:", len(prs.slides))


if __name__ == "__main__":
    main()
