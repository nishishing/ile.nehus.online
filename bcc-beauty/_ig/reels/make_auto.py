# 使い方: python3 make_auto.py … CFG の各 sid について reels/<sid>.html を書く（中身は drafts/<sid>.json の要点と選び分け）
import json, os, re
H = os.path.dirname(os.path.abspath(__file__))
def W(a, b, c, d): return [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]]]
CFG = {
 "refundhub": dict(words=[["請求","連絡そのものが手間"],["回収","現地決済は取りこぼす"],["空き枠","空いたまま終わる"],["再予約","案内まで手が回らない"]], ask="キャンセル料、取れてる？", say=["請求から","再予約まで、","自動で。"], mark=1, name="RefundHub", kind="キャンセル料の自動回収", end=["キャンセル対策の相談は、","BCCへ。"]),
 "stylepost": dict(words=[["スタイル","写真の更新が止まる"],["ブログ","書く時間がない"],["口コミ","返信が追いつかない"],["属人化","人によって質が変わる"]], ask="HPB、後回しになってない？", say=["HPBの更新を、","自動で。"], mark=1, name="スタイルポスト", kind="HPBの自動更新ツール", end=["HPBの更新の相談は、","BCCへ。"]),
 "hairstyle-market": dict(words=[["撮影","日が作れない"],["写真","掲載する分が足りない"],["掲載","そのまま止まる"],["雰囲気","欲しい写真がない"]], ask="掲載、止まってない？", say=["スタイル写真は、","仕入れられる。"], mark=1, name="ヘアスタイル販売サイト", kind="撮影なしで、スタイル写真を", end=["スタイル写真の相談は、","BCCへ。"]),
 "next-beauty-tech": dict(words=[["物件","どこで探す？"],["融資","事業計画が組めない"],["内装","頼む先が分からない"],["集客","オープン後が不安"]], ask="開業、窓口バラバラ？", say=["開業を、","窓口ひとつで。"], mark=1, name="NEXT BEAUTY TECH", kind="開業のワンストップ支援", end=["開業の相談は、","BCCへ。"]),
 "mutas": dict(words=[["求人","人が集まらない"],["離職","定着しない"],["独立","辞めて店を出す"],["住まい","社員の部屋探し"]], ask="人の課題、不動産で？", say=["不動産事業を、","自社で持つ。"], mark=1, name="ムータス", kind="不動産の事業提携", end=["不動産事業の相談は、","BCCへ。"]),
 "instagram": dict(words=[["フォロワー","増えても予約が来ない"],["投稿","頑張っても繋がらない"],["導線","予約までの道がない"],["ファン","集まる形がない"]], ask="インスタ、売上になってる？", say=["フォロワーより、","予約に変わる","運用を。"], mark=1, name="Instagramコンサル", kind="売上につながる運用コンサル", end=["Instagramの相談は、","BCCへ。"]),
 "toko": dict(words=[["育成","人が育たない"],["離職","新人が辞める"],["採用","採る前の設計がない"],["幹部","次の柱が育たない"]], ask="人、残ってますか？", say=["育てて、","残す仕組みを。"], mark=1, name="人材育成・採用支援", kind="現場を知る専門家が伴走", end=["育成と採用の相談は、","BCCへ。"]),
 "freed": dict(words=[["企画","何を撮ればいい？"],["撮影","時間が取れない"],["編集","手が回らない"],["分析","伸びた理由が分からない"]], ask="TikTok、任せられる？", say=["企画から","分析まで、","任せる。"], mark=2, name="フリード", kind="TikTok運用代行", end=["TikTokの相談は、","BCCへ。"]),
 "stylebase": dict(words=[["物件","探し方が分からない"],["資金","融資が不安"],["設計","動線が読めない"],["申請","保健所の手続き"]], ask="開業、全部ひとりで？", say=["ハサミ以外を、","任せられる。"], mark=1, name="StyleBase", kind="設計から始める開業支援", end=["開業の相談は、","BCCへ。"]),
 "atsukyakumania": dict(words=[["外注","契約が終わると戻る"],["知識","サロンに残らない"],["HPB","任せきり"],["Google","手が回らない"]], ask="集客、任せきり？", say=["集客を、","自分で回せる","サロンへ。"], mark=1, name="集客マニア", kind="知識装着型の集客コンサル", end=["集客の相談は、","BCCへ。"]),
 "sunny-side-life": dict(words=[["動線","スタッフが歩き回る"],["収納","置き場が足りない"],["配置","セット面が回らない"],["工事","直すには工事が要る"]], ask="その内装、回ってる？", say=["内装は、","回転率から","設計する。"], mark=1, name="SUNNY SIDE LIFE", kind="売上につながる内装", end=["内装の相談は、","BCCへ。"]),
 "gita": dict(words=[["掲載","やめると集客も止まる"],["採用","人が来ない"],["撮影","何を撮ればいい？"],["資産","何も残らない"]], ask="集客、借り物になってない？", say=["積み上げが、","自社に残る。"], mark=1, name="ギータ", kind="集客と採用のTikTok運用", end=["TikTokの相談は、","BCCへ。"]),
 "real-estate-salon": dict(words=[["電気","容量が足りない"],["給排水","引けない"],["ガス","容量が読めない"],["導線","シャンプー台が置けない"]], ask="その物件、美容室いける？", say=["物件探しは、","設備で決まる。"], mark=1, name="美容室専門の不動産屋", kind="開業特化の不動産サービス", end=["物件の相談は、","BCCへ。"]),
 "biyoushijuku": dict(words=[["一般論","自店に当てはまらない"],["数字","見ていない"],["指名","増えない"],["継続","ひとりで続かない"]], ask="SNS、一般論のまま？", say=["SNS集客を、","数字で決める。"], mark=1, name="美容師塾", kind="SNS集客のマンツーマン", end=["SNS集客の相談は、","BCCへ。"]),
 "tonari-seminar": dict(words=[["講師","呼ぶ伝手がない"],["技術","全員に同じ内容を"],["移動","店を空けられない"],["分野","課題に合う講習を"]], ask="講習、店でできる？", say=["講師が、","店に来る。"], mark=1, name="臨店セミナー", kind="現役スタイリストの講習", end=["講習の相談は、","BCCへ。"]),
 "ones": dict(words=[["卒業","契約が終わると戻る"],["新規","伸びない"],["HPB","中身が分からない"],["minimo","使いこなせない"]], ask="集客支援、頼りきり？", say=["半年で、","自分で回せる","状態へ。"], mark=1, name="ONE's流", me="ONE's", kind="半年で卒業する集客支援", end=["集客の相談は、","BCCへ。"]),
}
def name_size(n):
    w = sum(.78 if c.isupper() and c.isascii() else .62 if re.match(r"[ -~]", c) else 1.0 for c in n) * 1.04
    return min(146, int(980 / w))
for sid, c in CFG.items():
    d = json.load(open(os.path.join(H, "..", "drafts", sid + ".json")))
    S = d["slides"]
    cards = [[x["label"], x["heading"]] for x in S if x["type"] == "point"]
    cards += [["さらに", x["heading"].replace("\n", "")] for x in S[2:] if x["type"] == "list"]
    ch = next(x for x in S if x["type"] == "choose")
    D = dict(head=re.sub(r"とは(どういうものか)?$", "", d["title"]), cards=cards[:3], chHead=ch["heading"], pairs=[[p["when"], p["pick"]] for p in ch["pairs"]])
    C = dict(c, me=c.get("me", c["name"]), nameSize=name_size(c["name"]), endAt=14.2)
    open(os.path.join(H, sid + ".html"), "w").write(f'''<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="kit.css"><link rel="stylesheet" href="auto.css"></head><body>
<script src="kit.js"></script><script src="auto.js"></script><script>
autoReel({json.dumps(C, ensure_ascii=False)},{json.dumps(D, ensure_ascii=False)});
</script></body></html>
''')
    print(sid, D["head"], "|", " / ".join(x[1] for x in D["cards"]))
