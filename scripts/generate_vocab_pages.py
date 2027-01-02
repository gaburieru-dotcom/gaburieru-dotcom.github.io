#!/usr/bin/env python3
"""Generate SEO-ready vocabulary list pages and hub page from tangotyou_presets_json."""
import html
import json
import pathlib
import datetime
import re

WEB_ROOT = pathlib.Path(__file__).resolve().parents[1]
PRESETS_DIR = WEB_ROOT.parent.parent / "tangotyou" / "tangotyou_presets_json"
CUSTOM_DIR = WEB_ROOT / "data" / "vocab"
SITE_ORIGIN = "https://sbmgtech.com"
APP_STORE_URL = "https://apps.apple.com/jp/app/id6670315761"
TODAY = datetime.date.today().isoformat()

PAGES = [
    {
        "slug": "vocab-toeic600.html",
        "share_id": "TOEIC600",
        "json_file": "toeic600.json",
        "title": "TOEIC 600点 基礎英単語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "TOEIC 600点 基礎英単語",
        "badge": "TOEIC 600点対策",
        "desc": "TOEIC 600点を目指す人向けの必須英単語一覧。ブラウザで意味隠し（赤シート）・音声発音・4択テストができ、1タップでiPhoneアプリ「暗記無双」に取り込めます。",
        "keywords": "TOEIC 600, 英単語, 一覧, 基礎, 単語帳, アプリ, 暗記無双",
        "summary": "TOEIC L&Rテストで600点突破を目指す上で外せないビジネス・日常基礎単語を厳選収録。スキマ時間にブラウザでチェックし、覚えたくない苦手語だけアプリへ送れます。",
    },
    {
        "slug": "vocab-toeic730.html",
        "share_id": "TOEIC730",
        "json_file": "toeic730.json",
        "title": "TOEIC 730点 頻出英単語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "TOEIC 730点 頻出英単語",
        "badge": "TOEIC 730点対策",
        "desc": "TOEIC 730点突破に必要な中級・頻出英単語一覧。意味隠し・発音再生・5問ミニテストに対応し、そのままiPhoneアプリ「暗記無双」に丸ごと取り込めます。",
        "keywords": "TOEIC 730, 英単語, 一覧, 頻出, 中級, 暗記無双",
        "summary": "Part 5〜7の長文・メール・アナウンスで頻出する中級語彙を網羅。知らない単語だけチェックして自分専用の苦手単語帳としてアプリへインポートできます。",
    },
    {
        "slug": "vocab-toeic860.html",
        "share_id": "TOEIC860",
        "json_file": "toeic860.json",
        "title": "TOEIC 860点 上級英単語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "TOEIC 860点 上級英単語",
        "badge": "TOEIC 860点対策",
        "desc": "TOEIC 860点以上を狙う上級者向けの難関・ハイスコア英単語一覧。検索・意味隠し・音声再生付きで、アプリへの1タップ取り込みにも対応しています。",
        "keywords": "TOEIC 860, TOEIC 900, 上級英単語, 一覧, 難単語, 暗記無双",
        "summary": "高得点帯の壁を超えるためのビジネス上級語彙・言い換え表現を収録。未習得の単語だけをチェックして効率よくSNSロック解除クイズに組み込めます。",
    },
    {
        "slug": "vocab-high-school.html",
        "share_id": "HIGHSCHOOL",
        "json_file": "high_school.json",
        "title": "高校・大学受験 基礎英単語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "高校・大学受験 英単語",
        "badge": "高校・大学受験",
        "desc": "共通テスト・大学受験・高校英語で頻出の基礎〜標準英単語一覧。ブラウザで赤シート復習・発音チェックができ、1タップで「暗記無双」に取り込めます。",
        "keywords": "高校英単語, 大学受験, 共通テスト, 英単語一覧, 暗記無双",
        "summary": "高校定期テストから共通テスト・私大入試の土台となる重要英単語を収録。知らない単語だけを選んでiPhoneへ送り、通学中の聞き流しやアラーム復習に活用できます。",
    },
    {
        "slug": "vocab-junior-high.html",
        "share_id": "JUNIORHIGH",
        "json_file": "junior_high.json",
        "title": "中学必修 英単語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "中学必修 英単語",
        "badge": "中学英語・やり直し",
        "desc": "中学英語の必修英単語を一覧で総復習。発音再生・意味隠し・4択クイズ付きで、英語のやり直しや高校入試対策に最適。1タップでアプリに取り込めます。",
        "keywords": "中学英単語, 必修, 英単語一覧, 基礎英語, 暗記無双",
        "summary": "英語の基礎を固める中学必修単語をまとめて確認できます。発音を聴きながら赤シートでチェックし、苦手な単語だけをアプリへ送信できます。",
    },
    {
        "slug": "vocab-phrasal.html",
        "share_id": "PHRASAL",
        "json_file": "phrasal.json",
        "title": "英語 重要句動詞・熟語一覧（音声・赤シート・4択テスト付き）",
        "short_title": "重要句動詞・熟語",
        "badge": "句動詞・熟語",
        "desc": "会話・ニュース・TOEICでよく出る英語の句動詞・イディオム一覧。動詞＋前置詞のニュアンスを確認しながら1タップで「暗記無双」に取り込めます。",
        "keywords": "英語 句動詞, 英熟語 一覧, イディオム, TOEIC, 暗記無双",
        "summary": "take in, come across, look forward to など、単語単体では意味が取りにくい重要句動詞・熟語を厳選しました。",
    },
    {
        "slug": "vocab-daily-travel.html",
        "share_id": "DAILYTRAVEL",
        "json_file": "daily_travel.json",
        "title": "日常会話・海外旅行 英単語・フレーズ一覧（音声・赤シート付き）",
        "short_title": "日常会話・海外旅行",
        "badge": "日常会話・旅行",
        "desc": "海外旅行や日常英会話ですぐ使える英単語・フレーズ一覧。音声発音の確認と赤シート復習ができ、そのままiPhoneアプリ「暗記無双」に取り込めます。",
        "keywords": "日常英会話, 海外旅行, 英単語 一覧, フレーズ, 暗記無双",
        "summary": "空港・ホテル・レストラン・街歩きなど、海外旅行や日常会話でそのまま役立つ実践的な表現を収録しています。",
    },
    {
        "slug": "vocab-eiken5.html",
        "short_title": "英検5級向け 英単語",
        "badge": "英検5級の基礎練習",
        "desc": "英検5級を目指す方向けの日常・学校・家族の基礎英単語を例文、音声、赤シート、ミニテストで練習。公式単語一覧ではありません。",
        "summary": "初めての英語学習で身近な物・人・動作を表す基礎語を練習しましょう。まず音声を聞き、例文の中で意味を確かめます。英検5級向けの自主学習リストであり、公式の出題範囲ではありません。",
        "share_id": None,
        "json_file": "eiken5.json",
        "custom": True,
        "title": "英検5級向け 英単語一覧（練習用・例文・音声）",
        "keywords": "英検5級向け 英単語一覧,例文,英単語,暗記無双"
    },
    {
        "slug": "vocab-eiken4.html",
        "short_title": "英検4級向け 英単語",
        "badge": "英検4級の基礎練習",
        "desc": "英検4級を目指す方向けの動詞、外出、学校生活、日常の副詞を例文と音声で練習できる無料英単語一覧。公式単語一覧ではありません。",
        "summary": "日常の予定や過去の出来事を伝える動詞、場所や時間の語句を練習します。例文でどの場面に使うかを確認しましょう。英検4級向けの自主学習リストであり、公式の出題範囲ではありません。",
        "share_id": None,
        "json_file": "eiken4.json",
        "custom": True,
        "title": "英検4級向け 英単語一覧（練習用・例文・音声）",
        "keywords": "英検4級向け 英単語一覧,例文,英単語,暗記無双"
    },
    {
        "slug": "vocab-eiken3.html",
        "short_title": "英検3級向け 英単語",
        "badge": "英検3級の自主学習",
        "desc": "英検3級向け英単語60語を無料で練習。日本語の意味・例文・音声・赤シート、短文穴埋め6問（解説・復習付き）と5問のミニテスト。独自の練習用リストです。",
        "summary": "自分の意見や理由を表す動詞、身近な社会や環境の語を練習します。例文を読み、単語の意味だけでなく文の中の使われ方を確認しましょう。英検3級向けの自主学習リストであり、公式の出題範囲ではありません。",
        "share_id": None,
        "json_file": "eiken3.json",
        "custom": True,
        "title": "英検3級向け 英単語一覧（60語・例文・穴埋めテスト）",
        "interactive_context": True,
        "keywords": "英検3級向け 英単語一覧,例文,英単語,暗記無双"
    },
    {
        "slug": "vocab-irregular-verbs.html",
        "short_title": "英語の不規則動詞",
        "badge": "原形・過去形・過去分詞",
        "desc": "英語の不規則動詞の原形・過去形・過去分詞を日本語の意味、オリジナルの過去形の例文と発音で練習できる無料一覧。",
        "summary": "原形と過去形・過去分詞をセットで学びましょう。括弧内は過去形・過去分詞の順です。英文は過去形の使用例です。readは現在形と過去形で綴りは同じですが発音が変わります。",
        "share_id": None,
        "json_file": "irregular.json",
        "custom": True,
        "title": "英語の不規則動詞 一覧（例文・音声・赤シート）",
        "keywords": "英語の不規則動詞 一覧,例文,英単語,暗記無双"
    },
    {
        "slug": "vocab-prepositions.html",
        "short_title": "英語の前置詞・複合前置詞",
        "badge": "場所・時間・方向・関係",
        "desc": "at・in・onなどの前置詞と複合前置詞を、日本語の意味、オリジナル例文、発音とミニテストで学べる無料英語一覧。",
        "summary": "場所、時間、移動方向、原因など、前置詞が表す関係を英文で確認します。一つの前置詞には複数の意味や用法があり、掲載する意味は例文を理解するための代表例です。",
        "share_id": None,
        "json_file": "prepositions.json",
        "custom": True,
        "title": "英語の前置詞・複合前置詞 一覧（例文・音声・赤シート）",
        "keywords": "英語の前置詞・複合前置詞 一覧,例文,英単語,暗記無双"
    },
    {'slug': 'vocab-eiken-pre2.html',
     'json_file': 'eiken_pre2.json',
     'short_title': '英検準2級向け 英単語',
     'badge': '英検準2級の自主学習',
     'desc': '英検準2級を目指す方向けに学校、地域活動、予定、依頼を表す英単語と熟語を独自例文・音声・赤シートで練習。公式の頻出単語一覧ではありません。',
     'summary': '学校や地域活動で予定を伝えたり、人に頼んだりする場面を想定した自主学習リストです。動詞とその後ろに続く語句を例文で確認しましょう。英検準2級の公式出題範囲・頻出語一覧ではありません。',
     'share_id': None,
     'custom': True,
     'title': '英検準2級向け 英単語 一覧（例文・音声・赤シート）',
     'keywords': '英検準2級向け 英単語,英単語一覧,例文,暗記無双'},
    {'slug': 'vocab-eiken-pre2plus.html',
     'json_file': 'eiken_pre2plus.json',
     'short_title': '英検準2級プラス向け 英単語',
     'badge': '英検準2級プラスの自主学習',
     'desc': '英検準2級プラスを目指す方向けに身近な社会、学校、仕事、デジタル生活を説明する英単語を独自例文・音声・赤シートで練習。公式単語一覧ではありません。',
     'summary': '身近な社会の出来事や生活上の変化を具体的に説明するための自主学習リストです。原因と結果、比較、意見を表す語を英文の中で練習します。英検準2級プラスは準2級とは別の級で、この一覧は公式出題範囲ではありません。',
     'share_id': None,
     'custom': True,
     'title': '英検準2級プラス向け 英単語 一覧（例文・音声・赤シート）',
     'keywords': '英検準2級プラス向け 英単語,英単語一覧,例文,暗記無双'},
    {'slug': 'vocab-eiken2.html',
     'json_file': 'eiken2.json',
     'short_title': '英検2級向け 英単語',
     'badge': '英検2級の自主学習',
     'desc': '英検2級を目指す方向けに環境、科学、社会制度、経済について読む・説明する英単語を独自の例文、音声、赤シートで練習。公式単語一覧ではありません。',
     'summary': '環境や科学技術、公共政策などの文章で意見や根拠を理解する練習用です。抽象的な名詞と動詞を例文の文脈で整理しましょう。英検2級の公式出題範囲や頻出語の一覧ではありません。',
     'share_id': None,
     'custom': True,
     'title': '英検2級向け 英単語 一覧（例文・音声・赤シート）',
     'keywords': '英検2級向け 英単語,英単語一覧,例文,暗記無双'},
    {'slug': 'vocab-conjunctions.html',
     'json_file': 'conjunctions.json',
     'short_title': '英語の接続詞・つなぎ言葉',
     'badge': '長文読解・作文',
     'desc': '英語の接続詞・接続表現を日本語の意味、文脈に合う独自例文、音声、赤シート、4択テストで学べる無料一覧。',
     'summary': '理由・条件・対比・追加・例示を表す接続詞と接続副詞をまとめました。becauseとbecause ofのように後ろに続く形が異なる表現も、英文で確かめましょう。接続副詞や句も含みます。',
     'share_id': None,
     'custom': True,
     'title': '英語の接続詞・つなぎ言葉 一覧（例文・音声・赤シート）',
     'keywords': '英語の接続詞・つなぎ言葉,英単語一覧,例文,暗記無双'},
    {'slug': 'vocab-business-email.html',
     'json_file': 'business_email.json',
     'short_title': 'ビジネス英語・英文メール',
     'badge': '仕事・英文メール',
     'desc': '英文メールや職場で使う依頼、確認、日程調整、書類に関する英単語・フレーズをオリジナル例文と発音で学べる無料一覧。',
     'summary': '英文メールで依頼、日程変更、書類の確認を行う場面を想定した練習リストです。単語だけでなく丁寧な依頼表現とその使い方を実際の文で確認できます。',
     'share_id': None,
     'custom': True,
     'title': 'ビジネス英語・英文メール 一覧（例文・音声・赤シート）',
     'keywords': 'ビジネス英語・英文メール,英単語一覧,例文,暗記無双'},
    {'badge': '小学校英語の入門',
     'custom': True,
     'desc': '小学生向けの身近な英単語を短い例文と音声、赤シート、4択と穴埋め練習で学ぶ無料一覧。',
     'json_file': 'elementary.json',
     'keywords': '小学生向け 英単語, 英単語一覧, 例文, 穴埋め, 暗記無双',
     'share_id': None,
     'short_title': '小学生向け 英単語',
     'slug': 'vocab-elementary.html',
     'summary': '色・食べ物・動物・学校・身近な動作を、短い英文と音声で練習します。英語に初めて触れる方向けの独自教材です。学校・教科書の指定単語一覧ではありません。',
     'title': '小学生向け 英単語一覧（無料・例文・音声・穴埋め）'},
    {'badge': '中1・自己紹介と日常',
     'custom': True,
     'desc': '中1向けの自己紹介・日常生活・学校・道案内の英単語を例文、音声、4択、穴埋めで復習する無料一覧。',
     'json_file': 'junior_high_1.json',
     'keywords': '中学1年生向け 英単語, 英単語一覧, 例文, 穴埋め, 暗記無双',
     'share_id': None,
     'short_title': '中学1年生向け 英単語',
     'slug': 'vocab-junior-high-1.html',
     'summary': '自己紹介、学校生活、日課、場所や道順を表す英単語を使い、現在形・can・疑問文を復習します。中1の内容を意識した独自の練習用教材で、教科書の指定語一覧ではありません。',
     'title': '中学1年生向け 英単語一覧（無料・例文・音声・穴埋め）'},
    {'badge': '中2・出来事と予定',
     'custom': True,
     'desc': '中2向けの過去の出来事・予定・比較・依頼に役立つ英単語を例文、音声、赤シート、穴埋めで学ぶ無料一覧。',
     'json_file': 'junior_high_2.json',
     'keywords': '中学2年生向け 英単語, 英単語一覧, 例文, 穴埋め, 暗記無双',
     'share_id': None,
     'short_title': '中学2年生向け 英単語',
     'slug': 'vocab-junior-high-2.html',
     'summary': '過去の出来事、予定、比較、誘い・依頼を説明する語を練習します。過去形、不定詞、比較表現などと一緒に使う練習です。中2向けの独自教材であり、学校ごとの指定語一覧ではありません。',
     'title': '中学2年生向け 英単語一覧（無料・例文・音声・穴埋め）'},
    {'badge': '中3・高校入試前の読解と作文',
     'custom': True,
     'desc': '中3向けの高校入試前の読解・英作文に役立つ英単語を独自例文、音声、赤シート、文脈穴埋めで学ぶ無料一覧。',
     'json_file': 'junior_high_3.json',
     'keywords': '中学3年生向け 英単語, 英単語一覧, 例文, 穴埋め, 暗記無双',
     'share_id': None,
     'short_title': '中学3年生向け 英単語',
     'slug': 'vocab-junior-high-3.html',
     'summary': '経験を伝える、物の作り方を説明する、社会や環境について意見と根拠を述べる場面を練習します。現在完了・受け身・関係詞を含む短い英文で文脈を確認しましょう。中3・高校入試前の自主学習用であり、公式の必須語一覧や出題範囲ではありません。',
     'title': '中学3年生向け 英単語一覧（無料・例文・音声・穴埋め）'},
    {'badge': '英検準1級・社会と科学',
     'custom': True,
     'desc': '英検準1級を目指す方向けの社会・環境・科学・政策の英単語を独自例文、音声、赤シート、文脈4択で練習。公式単語一覧ではありません。',
     'json_file': 'eiken_pre1.json',
     'keywords': '英検準1級向け 英単語, 英単語一覧, 例文, 語彙問題, 暗記無双',
     'share_id': None,
     'short_title': '英検準1級向け 英単語',
     'slug': 'vocab-eiken-pre1.html',
     'summary': '社会や科学、政策、研究に関する英文の読み取りを練習します。動詞と名詞の組み合わせに注意し、文脈から意味を選びましょう。英検準1級の公式単語一覧・出題範囲ではなく、独自の自主学習教材です。',
     'title': '英検準1級向け 英単語一覧（無料・例文・文脈4択）'},
    {'badge': '英検1級・抽象語と精密な語義',
     'custom': True,
     'desc': '英検1級を目指す方向けの批評・政策・学術的な上級英単語を独自例文、音声、赤シート、文脈4択で練習する無料一覧。公式頻出語ではありません。',
     'json_file': 'eiken1.json',
     'keywords': '英検1級向け 英単語, 英単語一覧, 例文, 語彙問題, 暗記無双',
     'share_id': None,
     'short_title': '英検1級向け 英単語',
     'slug': 'vocab-eiken1.html',
     'summary': '抽象的な議論、批判、政策評価、文章のニュアンスを読むための上級語彙を選びました。似た語の意味の違いをオリジナル例文で練習します。英検1級の公式出題範囲・頻出語一覧ではなく、独自の自主学習教材です。',
     'title': '英検1級向け 英単語一覧（無料・例文・文脈4択）'},
]

HUB_GROUPS = [('category-eiken',
  '英検：級別の英単語',
  '基礎から社会的なテーマまで、受験する級に合わせて選べます。各リストは独自の自主学習教材で、公式出題範囲・頻出語一覧ではありません。',
  ['vocab-eiken5.html', 'vocab-eiken4.html', 'vocab-eiken3.html', 'vocab-eiken-pre2.html', 'vocab-eiken-pre2plus.html', 'vocab-eiken2.html', 'vocab-eiken-pre1.html', 'vocab-eiken1.html']),
 ('category-school', '小学生・中学・高校・大学受験', '小学生・中学各学年の自主学習や、全学年の総復習、高校・大学受験に。', ['vocab-elementary.html', 'vocab-junior-high-1.html', 'vocab-junior-high-2.html', 'vocab-junior-high-3.html', 'vocab-junior-high.html', 'vocab-high-school.html']),
 ('category-toeic',
  'TOEIC：目標スコア別',
  '目標に合わせた自主学習用リスト。公式の出題範囲・スコアを保証するものではありません。',
  ['vocab-toeic600.html', 'vocab-toeic730.html', 'vocab-toeic860.html']),
 ('category-grammar',
  '文法・読解に役立つ英単語',
  '動詞の変化や文のつながりを例文の中で練習しましょう。',
  ['vocab-irregular-verbs.html', 'vocab-prepositions.html', 'vocab-conjunctions.html', 'vocab-phrasal.html']),
 ('category-life', '日常会話・旅行・仕事', '実生活で使う場面を想像しながら、意味と発音を確認しましょう。', ['vocab-daily-travel.html', 'vocab-business-email.html'])]

COMMON_HEAD_STYLES = """
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Noto Sans JP', sans-serif; background: #f8fafc; color: #0f172a; line-height: 1.6; }
    .topbar { position: sticky; top: 0; z-index: 30; background: rgba(255,255,255,0.92); backdrop-filter: blur(12px); border-bottom: 1px solid #e2e8f0; }
    .topbar-inner { max-width: 960px; margin: 0 auto; padding: 10px 16px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .brand { display: flex; align-items: center; gap: 8px; text-decoration: none; color: #0f172a; font-weight: 800; font-size: 15px; }
    .brand img { width: 30px; height: 30px; border-radius: 8px; }
    .nav-links { display: flex; gap: 14px; flex-wrap: wrap; font-size: 13px; font-weight: 700; }
    .nav-links a { color: #4338ca; text-decoration: none; }
    .wrap { max-width: 960px; margin: 0 auto; padding: 24px 16px 96px; }
    .hero { background: linear-gradient(135deg, #4f46e5, #7c3aed); color: #fff; border-radius: 24px; padding: 28px 24px; box-shadow: 0 14px 36px rgba(79,70,229,0.22); }
    .badge { display: inline-block; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 800; margin-bottom: 10px; }
    h1 { margin: 0 0 10px; font-size: clamp(22px, 3.6vw, 30px); line-height: 1.3; }
    .hero p { margin: 0 0 18px; font-size: 14.5px; opacity: 0.94; }
    .cta-row { display: flex; gap: 10px; flex-wrap: wrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; padding: 12px 18px; border-radius: 12px; font-size: 14px; font-weight: 800; text-decoration: none; cursor: pointer; border: none; }
    .btn-white { background: #fff; color: #4338ca; box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
    .btn-ghost { background: rgba(255,255,255,0.16); color: #fff; border: 1px solid rgba(255,255,255,0.38); }
    .panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 20px; margin-top: 20px; box-shadow: 0 4px 16px rgba(15,23,42,0.04); }
    .controls { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
    .search-input { flex: 1; min-width: 200px; padding: 10px 14px; border-radius: 12px; border: 1.5px solid #cbd5e1; font-size: 14px; }
    .pill-btn { padding: 9px 14px; border-radius: 999px; border: 1.5px solid #cbd5e1; background: #fff; font-size: 13px; font-weight: 700; cursor: pointer; color: #334155; }
    .pill-btn.active { background: #4f46e5; border-color: #4f46e5; color: #fff; }
    .word-grid { display: grid; gap: 8px; margin-top: 14px; }
    .word-item { display: flex; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid #e2e8f0; border-radius: 14px; background: #fff; transition: background .15s; }
    .word-item:hover { background: #f8fafc; }
    .word-check { width: 19px; height: 19px; accent-color: #4f46e5; cursor: pointer; flex-shrink: 0; }
    .word-num { font-size: 12px; font-weight: 700; color: #94a3b8; width: 34px; flex-shrink: 0; }
    .word-main { flex: 1; min-width: 0; }
    .word-en { font-size: 16px; font-weight: 800; color: #0f172a; }
    .word-ja { font-size: 13.5px; color: #475569; margin-top: 2px; transition: filter .15s; }
    .hide-meanings .word-ja { filter: blur(6px); user-select: none; cursor: pointer; }
    .hide-meanings .word-ja.revealed { filter: none; }
    .speak-btn { border: none; background: #eef2ff; color: #4338ca; border-radius: 999px; padding: 6px 11px; font-size: 12px; font-weight: 700; cursor: pointer; flex-shrink: 0; }
    .quiz-box { background: linear-gradient(135deg, #eef2ff, #faf5ff); border: 1.5px solid #c7d2fe; border-radius: 18px; padding: 18px; margin-top: 20px; }
    .choice-btn { width: 100%; text-align: left; padding: 11px 14px; margin-top: 8px; border-radius: 11px; border: 1.5px solid #cbd5e1; background: #fff; font-size: 14px; font-weight: 700; cursor: pointer; }
    .choice-btn.ok { background: #dcfce7; border-color: #22c55e; color: #14532d; }
    .choice-btn.ng { background: #fee2e2; border-color: #ef4444; color: #7f1d1d; }
    .floating-bar { position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 40; width: min(620px, calc(100% - 24px)); background: #1e1b4b; color: #fff; border-radius: 18px; padding: 12px 16px; display: none; align-items: center; justify-content: space-between; gap: 12px; box-shadow: 0 16px 40px rgba(15,23,42,0.35); }
    .floating-bar.show { display: flex; }
    .hub-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 20px; }
    .hub-card { display: flex; flex-direction: column; justify-content: space-between; gap: 10px; background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px; text-decoration: none; color: inherit; box-shadow: 0 4px 14px rgba(15,23,42,0.04); }
    .hub-card:hover { border-color: #6366f1; }
    .hub-count { font-size: 12px; font-weight: 800; color: #4f46e5; background: #eef2ff; padding: 3px 9px; border-radius: 999px; display: inline-block; }
  </style>
"""


def interactive_context_html(questions):
    cards = []
    for n, q in enumerate(questions, 1):
        key = q["choices"].index(q["answer"])
        options = "".join(f'<li lang="en">{html.escape(c)}</li>' for c in q["choices"])
        buttons = "".join(f'<button type="button" class="choice-btn" lang="en" data-cq-choice="{i}">{html.escape(c)}</button>' for i, c in enumerate(q["choices"]))
        cards.append(f'''<article data-cq-question data-key="{key}" style="border-top:1px solid #e2e8f0;padding:14px 0;">
          <h3 data-cq-prompt tabindex="-1" lang="en" style="font-size:17px;margin:0 0 10px;">Q{n}. {html.escape(q["prompt"])}</h3>
          <ol data-cq-static type="A" style="padding-left:28px;">{options}</ol>
          <div data-cq-options hidden>{buttons}</div>
          <p data-cq-feedback role="status" tabindex="-1" style="font-weight:800;"></p>
          <details data-cq-answer style="margin:12px 0;"><summary style="cursor:pointer;font-weight:700;color:#4338ca;">答え・解説を見る</summary>
            <p lang="en" style="font-weight:800;color:#4338ca;">{html.escape(q["prompt"].replace("___", q["answer"]))}</p>
            <p>{html.escape(q["translation"])}</p><p>{html.escape(q["explanation"])}</p>
          </details>
          <button data-cq-next type="button" class="pill-btn" hidden>{"結果を見る" if n == len(questions) else "次の問題 →"}</button>
        </article>''')
    return f'''<section class="quiz-box" id="context-choices" data-context-quiz aria-labelledby="context-choices-heading" style="scroll-margin-top:90px;">
      <h2 id="context-choices-heading" style="font-size:18px;margin:0 0 8px;">英検3級の単語を例文で確認｜短文穴埋め（{len(questions)}問）</h2>
      <p style="font-size:14px;margin:0 0 12px;">空欄に入る最も自然な語を選びましょう。日本語訳と理由を確認してから次へ進めます。独自の練習問題で、英検の公式問題・合否判定ではありません。<a href="https://www.eiken.or.jp/eiken/exam/grade_3/solutions.html" target="_blank" rel="noopener noreferrer">公式の試験内容</a></p>
      <p data-cq-progress hidden style="font-weight:800;color:#4338ca;" aria-live="polite"></p>
      {"".join(cards)}
      <div data-cq-result hidden><h3 data-cq-score tabindex="-1" style="font-size:20px;margin:12px 0;"></h3>
        <h4>間違えた問題の復習</h4><p data-cq-perfect hidden>全問正解です！ 次は一覧で別の単語を復習しましょう。</p><ol data-cq-review style="padding-left:22px;"></ol>
        <div class="controls"><button type="button" class="pill-btn" data-cq-retry>もう一度</button><a class="pill-btn" href="#wordGrid">単語一覧で復習 ↓</a></div>
      </div>
    </section>'''


def build_detail_page(cfg: dict) -> dict:
    data = json.loads(((CUSTOM_DIR if cfg.get("custom") else PRESETS_DIR) / cfg["json_file"]).read_text(encoding="utf-8"))
    words = [w for w in data.get("words", []) if w.get("word") and w.get("meaning")]
    count = len(words)
    canonical = f"{SITE_ORIGIN}/{cfg['slug']}"
    has_preset = bool(cfg.get("share_id"))
    share_url = f"{SITE_ORIGIN}/s/{cfg['share_id']}" if has_preset else "#wordGrid"
    hero_cta = f"📲 全{count}語を「暗記無双」に取り込む" if has_preset else (f"{count}語の単語一覧・選択取込 ↓" if cfg.get("interactive_context") else "英単語を選んで取り込む ↓")
    quiz_cta = f"📲 全{count}語を取り込む" if has_preset else "一覧で復習・単語を選ぶ ↓"

    item_list_elements = [
        {"@type": "ListItem", "position": idx + 1, "name": f"{w['word']}（{w['meaning']}）"}
        for idx, w in enumerate(words[:50])
    ]
    json_ld = json.dumps(
        {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "ItemList",
                    "name": cfg["short_title"],
                    "url": canonical,
                    "numberOfItems": count,
                    "itemListElement": item_list_elements,
                },
                {
                    "@type": "FAQPage",
                    "mainEntity": [
                        {
                            "@type": "Question",
                            "name": f"{cfg['short_title']}（全{count}語）は無料でアプリに取り込めますか？",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": f"はい。ページ上部の「暗記無双に取り込む」ボタンから、全{count}語をそのまま無料iPhoneアプリ「暗記無双」へ1タップで追加できます。",
                            },
                        },
                        {
                            "@type": "Question",
                            "name": "覚えていない単語だけを選んでアプリに送ることはできますか？",
                            "acceptedAnswer": {
                                "@type": "Answer",
                                "text": "はい。各単語の左にあるチェックボックスで未習得の単語だけを選択し、画面下の「選んだ単語を暗記無双へ送る」を押すと自分専用の単語帳として取り込めます。",
                            },
                        },
                    ],
                },
            ],
        },
        ensure_ascii=False,
    ).replace("</", "<\\/")

    if not has_preset:
        ld = json.loads(json_ld)
        ld["@graph"] = [ld["@graph"][0]]
        json_ld = json.dumps(ld, ensure_ascii=False).replace("</", "<\\/")

    def example_html(w):
        return f'<div lang="en" style="font-size:12.5px;color:#64748b;margin-top:4px;">{html.escape(w["example"])}</div>' if w.get("example") else ""

    rows_html = "\n".join(
        f"""      <div class="word-item" data-search="{html.escape((w['word'] + ' ' + w['meaning']).lower())}">
        <input type="checkbox" class="word-check" data-w="{html.escape(w['word'])}" data-m="{html.escape(w['meaning'])}" aria-label="{html.escape(w['word'])}を選択" />
        <div class="word-num">{idx + 1}</div>
        <div class="word-main">
          <div class="word-en">{html.escape(w['word'])}</div>
          <div class="word-ja">{html.escape(w['meaning'])}</div>{example_html(w)}
        </div>
        <button type="button" class="speak-btn" data-speak="{html.escape(w['word'])}">🔊 発音</button>
      </div>"""
        for idx, w in enumerate(words)
    )

    # Optional, independently authored context drills for school-grade study lists.
    practice = data.get("practice", [])
    practice_html = ""
    if practice:
        drills = "".join(
            f'<details style="border-top:1px solid #e2e8f0;padding:12px 0;"><summary style="cursor:pointer;font-weight:700;"><span lang="en">{html.escape(q["prompt"])}</span><br><span style="color:#475569;font-weight:400;">{html.escape(q["hint"])}（タップで答え）</span></summary><p lang="en" style="margin:8px 0;color:#4338ca;font-weight:700;">{html.escape(q["prompt"].replace("___", q["answer"]))}</p></details>'
            for q in practice
        )
        practice_html = f'<section class="panel" aria-labelledby="context-practice"><h2 id="context-practice" style="font-size:17px;margin:0 0 6px;">例文の穴埋め練習（{len(practice)}問）</h2><p style="margin:0 0 12px;font-size:14px;">日本語のヒントを見て、空欄に入る語を考えましょう。必要に応じて動詞の形も変えます。タップすると例文の答えを確認できます。</p>{drills}</section>'
    # Original context questions: an explicit answer reveal; study use, not an official exam.
    context_questions = data.get("context_questions", [])
    context_html = ""
    if context_questions and cfg.get("interactive_context"):
        context_html = interactive_context_html(context_questions)
    elif context_questions:
        questions = []
        for n, q in enumerate(context_questions, 1):
            choices = "".join(f'<li lang="en">{html.escape(c)}</li>' for c in q["choices"])
            correct = html.escape(q["prompt"].replace("___", q["answer"]))
            explanation = html.escape(q["explanation"])
            questions.append(f'<div style="border-top:1px solid #e2e8f0;padding:14px 0;"><strong lang="en">Q{n}. {html.escape(q["prompt"])}</strong><ol type="A" style="margin:8px 0 12px;padding-left:28px;">{choices}</ol><details><summary style="cursor:pointer;font-weight:700;color:#4338ca;">答え・解説を確認</summary><p lang="en" style="color:#4338ca;font-weight:700;margin:8px 0;">{correct}</p><p style="margin:0;">{explanation}</p></details></div>')
        context_html = f'<section class="panel" aria-labelledby="context-choices"><h2 id="context-choices" style="font-size:17px;margin:0 0 6px;">文脈4択の練習（{len(context_questions)}問）</h2><p style="font-size:14px;margin:0 0 12px;">空欄に入る最も自然な語を選び、答えと日本語の解説を確認してください。独自の練習問題であり、実際の英検の問題ではありません。</p>{"".join(questions)}</section>'
    context_before = "    " + context_html + "\n" if cfg.get("interactive_context") else ""
    context_after = "" if cfg.get("interactive_context") else context_html
    context_script = '  <script defer src="assets/js/vocab-context-quiz.js"></script>\n' if cfg.get("interactive_context") else ""
    context_nav = '        <a class="btn btn-ghost" href="#context-choices">短文穴埋め6問を始める ↓</a>\n' if cfg.get("interactive_context") else ""
    grade_links = ''
    if cfg['slug'] in ('vocab-junior-high.html', 'vocab-eiken3.html'):
        grade_links = '<section class="panel" aria-labelledby="grade-review"><h2 id="grade-review" style="font-size:17px;margin:0 0 8px;">学年別の英単語・例文練習</h2><p style="font-size:14px;">目的に合わせて、一覧と文脈の穴埋め問題で復習できます。</p><div class="controls"><a class="pill-btn" href="vocab-junior-high-1.html">中学1年生向け</a><a class="pill-btn" href="vocab-junior-high-2.html">中学2年生向け</a><a class="pill-btn" href="vocab-junior-high-3.html">中学3年生向け</a></div></section>'

    other_links = "".join(
        f'<a class="hub-card" href="{p["slug"]}"><div style="font-weight:800;font-size:15px;">{html.escape(p["short_title"])}</div><div style="font-size:12.5px;color:#64748b;">一覧・テスト・取込 →</div></a>'
        for p in PAGES
        if p["slug"] != cfg["slug"]
    )

    page_html = f"""<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{html.escape(cfg['title'])} | 暗記無双</title>
  <meta name="description" content="{html.escape(cfg['desc'])}" />
  <meta name="keywords" content="{html.escape(cfg['keywords'])}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="{canonical}" />
  <link rel="icon" type="image/png" href="anki_musou_icon.png" />
  <link rel="apple-touch-icon" href="anki_musou_icon.png" />
  <meta name="apple-itunes-app" content="app-id=6670315761" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="自分で作る単語帳〜暗記無双〜" />
  <meta property="og:title" content="{html.escape(cfg['title'])}" />
  <meta property="og:description" content="{html.escape(cfg['desc'])}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{SITE_ORIGIN}/anki_musou_icon.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-2KWG97NY59"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-2KWG97NY59');</script>
  <script defer src="assets/js/home.js"></script>
{context_script}  <script type="application/ld+json">{json_ld}</script>
  {COMMON_HEAD_STYLES}
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="anki-musou.html"><img src="anki_musou_icon.png" alt="暗記無双" /><span>暗記無双</span></a>
      <nav class="nav-links">
        <a href="vocab-lists.html">単語一覧まとめ</a>
        <a href="vocab-check.html">18問の無料英単語レベルチェック</a>
        <a href="discover.html">長文教材</a>
        <a href="english-grammar.html">英文法Wiki</a>
      </nav>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <div class="badge">{html.escape(cfg['badge'])} • 全 {count} 語</div>
      <h1>{html.escape(cfg['short_title'])} 一覧</h1>
      <p>{html.escape(cfg['summary'])}</p>
      <div class="cta-row">
{context_nav}        <a class="btn btn-white" href="{share_url}">{hero_cta}</a>
        <a class="btn btn-ghost" href="{APP_STORE_URL}" target="_blank" rel="noopener">App Store で無料ダウンロード</a>
      </div>
    </section>

{context_before}    {grade_links}
    <section class="quiz-box" id="mini-quiz-section">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:15px;color:#312e81;">⚡️ この単語帳から5問ミニテスト</strong>
        <span id="mq-prog" style="font-size:12px;font-weight:800;color:#4f46e5;">1 / 5</span>
      </div>
      <div id="mq-body" style="margin-top:10px;"></div>
    </section>

    {practice_html}
    {context_after}

    <section class="panel">
      <div class="controls">
        <input id="vocabSearch" class="search-input" type="search" placeholder="単語や日本語の意味で絞り込み..." />
        <button type="button" id="btnToggleHide" class="pill-btn">🔴 意味を隠す（赤シート）</button>
        <button type="button" id="btnClearChecks" class="pill-btn">選択をクリア</button>
      </div>
      <div style="margin-top:10px;font-size:12.5px;color:#64748b;">
        💡 知らない単語にチェックを入れると、画面下のボタンから<strong>選んだ単語だけ</strong>を「暗記無双」へ送れます（表示中: <span id="visibleCount">{count}</span>語）。
      </div>
      <div id="wordGrid" class="word-grid">
{rows_html}
      </div>
    </section>

    <section class="panel">
      <h2 style="margin:0 0 6px;font-size:17px;">📚 他のレベル・目的別 英単語一覧</h2>
      <div class="hub-grid">{other_links}</div>
    </section>
  </main>

  <div id="floatingSendBar" class="floating-bar">
    <div>
      <div style="font-weight:800;font-size:14px;"><span id="selectedCount">0</span>語を選択中</div>
      <div style="font-size:11.5px;opacity:0.85;">一度に300語まで取り込めます</div>
    </div>
    <button type="button" id="btnSendSelected" class="btn btn-white" style="padding:10px 14px;font-size:13px;">📲 選んだ単語を取り込む</button>
  </div>

  <script>
  (function() {{
    const listTitle = {json.dumps(cfg['short_title'] + '（抜粋）', ensure_ascii=False)};
    const grid = document.getElementById('wordGrid');
    const search = document.getElementById('vocabSearch');
    const visibleCountEl = document.getElementById('visibleCount');
    const btnHide = document.getElementById('btnToggleHide');
    const btnClear = document.getElementById('btnClearChecks');
    const bar = document.getElementById('floatingSendBar');
    const selectedCountEl = document.getElementById('selectedCount');
    const btnSend = document.getElementById('btnSendSelected');

    function updateSelectedBar() {{
      const checked = grid.querySelectorAll('.word-check:checked');
      selectedCountEl.textContent = String(checked.length);
      bar.classList.toggle('show', checked.length > 0);
    }}

    grid.addEventListener('change', (e) => {{
      if (e.target.classList.contains('word-check')) updateSelectedBar();
    }});

    grid.addEventListener('click', (e) => {{
      const spk = e.target.closest('.speak-btn');
      if (spk && window.speechSynthesis) {{
        const u = new SpeechSynthesisUtterance(spk.dataset.speak || '');
        u.lang = 'en-US';
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(u);
        return;
      }}
      const ja = e.target.closest('.word-ja');
      if (ja && grid.classList.contains('hide-meanings')) {{
        ja.classList.toggle('revealed');
      }}
    }});

    search.addEventListener('input', () => {{
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      grid.querySelectorAll('.word-item').forEach((row) => {{
        const ok = !q || row.dataset.search.includes(q);
        row.style.display = ok ? 'flex' : 'none';
        if (ok) shown++;
      }});
      visibleCountEl.textContent = String(shown);
    }});

    btnHide.addEventListener('click', () => {{
      const active = grid.classList.toggle('hide-meanings');
      btnHide.classList.toggle('active', active);
      btnHide.textContent = active ? '👀 意味をすべて表示' : '🔴 意味を隠す（赤シート）';
      if (!active) {{
        grid.querySelectorAll('.word-ja.revealed').forEach((el) => el.classList.remove('revealed'));
      }}
    }});

    btnClear.addEventListener('click', () => {{
      grid.querySelectorAll('.word-check:checked').forEach((cb) => {{ cb.checked = false; }});
      updateSelectedBar();
    }});

    btnSend.addEventListener('click', async () => {{
      const checked = Array.from(grid.querySelectorAll('.word-check:checked'));
      if (checked.length > 300) {{ alert('一度に取り込めるのは300語までです。選択を減らしてからお試しください。'); return; }}
      if (!checked.length) return;
      btnSend.disabled = true;
      btnSend.textContent = '送信リンクを作成中...';
      try {{
        const res = await fetch('{SITE_ORIGIN}/api/public-share', {{
          method: 'POST',
          headers: {{ 'Content-Type': 'application/json' }},
          body: JSON.stringify({{
            title: listTitle,
            words: checked.map((cb) => ({{ word: cb.dataset.w, meaning: cb.dataset.m }}))
          }})
        }});
        const json = await res.json();
        if (json && json.success && json.shareUrl) {{
          window.location.href = json.shareUrl;
        }} else {{
          alert((json && json.error) || '取り込みリンクの作成に失敗しました。');
        }}
      }} catch (_) {{
        alert('通信エラーが発生しました。少し時間をおいてお試しください。');
      }} finally {{
        btnSend.disabled = false;
        btnSend.textContent = '📲 選んだ単語を取り込む';
      }}
    }});

    // 5問ミニテスト
    const quizData = Array.from(grid.querySelectorAll('.word-check'), (cb) => ({{w: cb.dataset.w, m: cb.dataset.m}}));
    const qBody = document.getElementById('mq-body');
    const qProg = document.getElementById('mq-prog');
    if (quizData.length >= 4) {{
      const shuffle = (a) => {{
        const arr = a.slice();
        for (let i = arr.length - 1; i > 0; i--) {{
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
        }}
        return arr;
      }};
      // Reuse the rendered list, and avoid repeating or obviously overlapping glosses.
      const glossParts = (meaning) => meaning.normalize('NFKC').toLowerCase()
        .split(/[、，,・;；／/]/).map((s) => s.trim()).filter(Boolean);
      const uniqueMeanings = [...new Set(quizData.map((x) => x.m))];
      const overlaps = (a, b) => a.some((x) => b.some((y) =>
        x === y || (x.length >= 2 && y.length >= 2 && (x.includes(y) || y.includes(x)))));
      function makeChoices(cur) {{
        const selected = [cur.m];
        const parts = [glossParts(cur.m)];
        for (const meaning of shuffle(uniqueMeanings)) {{
          const next = glossParts(meaning);
          if (parts.some((p) => overlaps(p, next))) continue;
          selected.push(meaning);
          parts.push(next);
          if (selected.length === 4) break;
        }}
        return shuffle(selected);
      }}
      let qs = shuffle(quizData).slice(0, 5), qi = 0, score = 0;
      function renderQ() {{
        if (qi >= qs.length) {{
          qProg.textContent = '完了';
          qBody.innerHTML = `<div style="text-align:center;padding:8px 0;"><div style="font-size:24px;font-weight:900;color:#4f46e5;">${{score}} / ${{qs.length}} 正解！</div><p style="font-size:13px;color:#475569;margin:6px 0 12px;">「暗記無双」に取り込むと、InstagramやYouTubeを開く前にこの単語でロック解除テストができます。</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;"><a class="btn" style="background:#4f46e5;color:#fff;" href="{share_url}">{quiz_cta}</a><button type="button" id="mq-retry" class="pill-btn">もう一度</button></div></div>`;
          document.getElementById('mq-retry').onclick = () => {{ qs = shuffle(quizData).slice(0, 5); qi = 0; score = 0; renderQ(); }};
          return;
        }}
        qProg.textContent = `${{qi + 1}} / ${{qs.length}}`;
        const cur = qs[qi];
        const choices = makeChoices(cur);
        qBody.innerHTML = `<div style="font-size:12px;color:#475569;">一覧に掲載されている意味を選びましょう。</div><div id="mq-word" style="font-size:21px;font-weight:800;margin-bottom:8px;color:#1e1b4b;"></div><div id="mq-choices"></div>`;
        document.getElementById('mq-word').textContent = cur.w;
        const box = document.getElementById('mq-choices');
        let locked = false;
        choices.forEach((ch) => {{
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'choice-btn';
          b.textContent = ch;
          b.onclick = () => {{
            if (locked) return;
            locked = true;
            if (ch === cur.m) {{ b.classList.add('ok'); score++; }}
            else {{
              b.classList.add('ng');
              Array.from(box.children).forEach((x) => {{ if (x.textContent === cur.m) x.classList.add('ok'); }});
            }}
            setTimeout(() => {{ qi++; renderQ(); }}, 600);
          }};
          box.appendChild(b);
        }});
      }}
      renderQ();
    }}
  }})();
  </script>
</body>
</html>
"""
    write_if_changed(WEB_ROOT / cfg["slug"], page_html)
    return {"slug": cfg["slug"], "short_title": cfg["short_title"], "badge": cfg["badge"], "count": count, "share_id": cfg["share_id"], "desc": cfg["desc"]}


HUB_STYLES = """<style>
    .hub-section { scroll-margin-top: 90px; margin-top: 26px; }
    .hub-section > h2 { margin: 0 0 5px; font-size: clamp(19px, 3vw, 24px); }
    .hub-section > p { margin: 0; font-size: 14px; color: #475569; }
    .hub-section .hub-grid { margin-top: 12px; }
    .hub-jumps { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
    .hub-jumps a { display: inline-flex; gap: 6px; align-items: center; color: #4338ca; background: #eef2ff; border: 1px solid #c7d2fe; border-radius: 12px; padding: 8px 12px; text-decoration: none; font-size: 13px; font-weight: 700; }
    .hub-jumps a:focus-visible, .hub-card a:focus-visible { outline: 3px solid #6366f1; outline-offset: 2px; }
    #choose-vocab { scroll-margin-top: 90px; }
    @media (max-width: 420px) { .hub-grid { grid-template-columns: 1fr; } .hero { padding: 22px 18px; } .topbar-inner { align-items: flex-start; } }
</style>"""

def build_hub_page(items: list):
    canonical = f"{SITE_ORIGIN}/vocab-lists.html"
    def card_import_url(it):
        return f"{SITE_ORIGIN}/s/{it['share_id']}" if it.get("share_id") else f"{it['slug']}#wordGrid"

    def card_import_label(it):
        return "📲 アプリへ取込" if it.get("share_id") else "単語を選んで取り込む"

    def render_cards(group_items):
        return "\n".join(
        f"""      <div class="hub-card">
        <div>
          <span class="hub-count">{html.escape(it['badge'])} • {it['count']}語</span>
          <h3 style="margin:8px 0 6px;font-size:18px;">{html.escape(it['short_title'])}</h3>
          <p style="margin:0;font-size:13px;color:#475569;">{html.escape(it['desc'])}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <a class="btn" style="background:#eef2ff;color:#4338ca;padding:9px 12px;font-size:12.5px;" href="{it['slug']}">{html.escape(it['short_title'])} 一覧・テスト</a>
          <a class="btn" style="background:#4f46e5;color:#fff;padding:9px 12px;font-size:12.5px;" href="{card_import_url(it)}">{card_import_label(it)}</a>
        </div>
      </div>"""
        for it in group_items
        )

    by_slug = {it["slug"]: it for it in items}
    groups = [(anchor, title, desc, [by_slug[slug] for slug in slugs if slug in by_slug])
              for anchor, title, desc, slugs in HUB_GROUPS]
    known = {it["slug"] for _, _, _, group in groups for it in group}
    remaining = [it for it in items if it["slug"] not in known]
    if remaining:
        groups.append(("category-other", "その他の英単語", "興味のあるテーマで学びましょう。", remaining))
    groups = [g for g in groups if g[3]]
    group_nav = " ".join(f'<a href="#{anchor}">{html.escape(title)}（{len(group)}）</a>'
                         for anchor, title, _, group in groups)
    cards_html = "\n".join(f'<section class="hub-section" id="{anchor}" aria-labelledby="{anchor}-title">\n'
                           f'  <h2 id="{anchor}-title">{html.escape(title)}</h2>\n'
                           f'  <p>{html.escape(desc)}</p>\n'
                           + ('  <p><a href="vocab-toeic-part5.html">TOEIC Part 5 短文穴埋め練習（無料9問・解説付き） →</a></p>\n' if anchor == "category-toeic" else '')
                           + f'  <div class="hub-grid">\n{render_cards(group)}\n  </div>\n</section>'
                           for anchor, title, desc, group in groups)


    hub_html = f"""<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>無料英単語一覧｜英検・TOEIC・小学生・中学・高校・日常英会話 | 暗記無双</title>
  <meta name="description" content="英検5級〜1級（準2級プラスを含む）の自主学習、TOEIC、小学生、中学1・2・3年生、高校・大学受験、接続詞、不規則動詞、英文メールなどの無料英単語一覧。ブラウザで音声・赤シート・4択テストを試し、選んだ単語をiPhoneアプリ「暗記無双」に取り込めます。" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="{canonical}" />
  <link rel="icon" type="image/png" href="anki_musou_icon.png" />
  <link rel="apple-touch-icon" href="anki_musou_icon.png" />
  <meta name="apple-itunes-app" content="app-id=6670315761" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="無料英単語一覧｜英検・TOEIC・小学生・中学・高校・日常英会話 | 暗記無双" />
  <meta property="og:description" content="英検・TOEIC・学校英語・文法・日常会話・仕事の英単語を無料で練習し、選んだ単語をiPhoneアプリ「暗記無双」に取り込めます。" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{SITE_ORIGIN}/anki_musou_icon.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-2KWG97NY59"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments);}}gtag('js',new Date());gtag('config','G-2KWG97NY59');</script>
  <script defer src="assets/js/home.js"></script>
  {COMMON_HEAD_STYLES}
  {HUB_STYLES}
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="anki-musou.html"><img src="anki_musou_icon.png" alt="暗記無双" /><span>暗記無双</span></a>
      <nav class="nav-links">
        <a href="anki-musou.html">アプリ紹介</a>
        <a href="vocab-check.html">18問の無料英単語レベルチェック</a>
        <a href="discover.html">長文教材</a>
        <a href="english-grammar.html">英文法Wiki</a>
      </nav>
    </div>
  </header>
  <main class="wrap">
    <section class="hero">
      <div class="badge">📚 登録不要・無料公開 · {len(items)}カテゴリー</div>
      <h1>レベル別・目的別 英単語一覧まとめ</h1>
      <p>ブラウザで発音・赤シート暗記・4択テストを試して、気に入った単語帳や知らない単語だけをそのままiPhoneアプリ「暗記無双」に取り込めます。</p>
      <div class="cta-row">
        <a class="btn btn-white" href="#choose-vocab">英単語帳を選ぶ ↓</a>
        <a class="btn btn-ghost" href="{APP_STORE_URL}" target="_blank" rel="noopener">App Store で「暗記無双」を入手</a>
        <a class="btn btn-ghost" href="vocab-check.html">18問の無料英単語レベルチェック</a>
      </div>
    </section>
    <section class="panel" id="choose-vocab" aria-labelledby="choose-vocab-title">
      <h2 id="choose-vocab-title" style="margin:0 0 8px;">どの英単語を覚える？</h2>
      <p style="margin:0;">目標から選ぶと、すぐに一覧・音声・赤シート・5問テストを使えます。迷ったら<a href="vocab-check.html">18問の無料英単語レベルチェック</a>へ。</p>
      <nav class="hub-jumps" aria-label="英単語カテゴリー">{group_nav}</nav>
    </section>
{cards_html}

    <section class="panel" aria-labelledby="study-vocab">
      <h2 id="study-vocab">一覧・音声・ミニテストの使い分け</h2>
      <ol>
        <li>一覧で意味と発音を確認し、まだ覚えていない語にチェックを入れます。</li>
        <li>赤シート機能で日本語の意味を隠し、自力で思い出してから答えを確認します。</li>
        <li>5問ミニテストで確認し、苦手な単語はiPhoneの暗記無双へ取り込みます（選択取り込みは一度に300語まで）。</li>
      </ol>
      <p>単語が文の中でどのように使われるかも知りたい方は、<a href="english-grammar.html">英文法Wiki</a>や<a href="discover.html">英語の読解教材ガイド</a>も合わせて活用できます。</p>
    </section>
  </main>
</body>
</html>
"""
    write_if_changed(WEB_ROOT / "vocab-lists.html", hub_html)


CHANGED_SLUGS = set()

def write_if_changed(path, content):
    if not path.exists() or path.read_text(encoding="utf-8") != content:
        path.write_text(content, encoding="utf-8")
        CHANGED_SLUGS.add(path.name)

def update_sitemap(slugs: list):
    sitemap_path = WEB_ROOT / "sitemap.xml"
    text = sitemap_path.read_text(encoding="utf-8")
    additions = []
    for slug in slugs:
        loc = f"{SITE_ORIGIN}/{slug}"
        if loc in text:
            if slug in CHANGED_SLUGS:
                pattern = r"(<loc>" + re.escape(loc) + r"</loc>\s*<lastmod>)[^<]+(</lastmod>)"
                text = re.sub(pattern, lambda m: m[1] + TODAY + m[2], text, count=1)
            continue
        additions.append(
            f"""  <url>
    <loc>{loc}</loc>
    <lastmod>{TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>"""
        )
    if additions:
        text = text.replace("</urlset>", "\n".join(additions) + "\n</urlset>")
    if text != sitemap_path.read_text(encoding="utf-8"):
        sitemap_path.write_text(text, encoding="utf-8")


def main():
    items = [build_detail_page(cfg) for cfg in PAGES]
    build_hub_page(items)
    update_sitemap(["vocab-lists.html"] + [cfg["slug"] for cfg in PAGES])
    print(f"Generated vocab-lists.html + {len(items)} vocab pages.")


if __name__ == "__main__":
    main()
