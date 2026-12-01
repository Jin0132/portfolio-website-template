# 公式サイトの見本（演奏・制作）

Next.js（App Router）で作った、演奏家にも、それ以外のクリエイターにも読み替えられる公式サイトの見本です。  
初期案件は **セクション単位のオーダーメイド** を前提にしており、各ブロックは独立したコンポーネント（レゴ）として着脱できます。

## 技術スタック

- Next.js 16（App Router / TypeScript）
- Tailwind CSS 4
- shadcn/ui
- lucide-react
- デプロイ先: Vercel（Hobby 無料枠を想定）

## ローカル開発

```bash
npm install
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開きます。

依頼者向けの範囲・料金・ドメインの説明は [`docs/制作に関する注意事項.md`](docs/制作に関する注意事項.md) を使います。

---

## 1. 新しい依頼者用サイトを作成する手順

依頼者ごとにリポジトリを複製し、**出したいセクションだけを残して中身を書き換える**運用です。汎用テンプレート化は案件が溜まってからで構いません。

### 1-1. リポジトリを用意する

GitHub Template から作成するか（後述）、このリポジトリをコピーします。

```bash
git clone <このリポジトリのURL> <新しいサイトのディレクトリ名>
cd <新しいサイトのディレクトリ名>
npm install
```

### 納品するときに消すもの

受注して納品サイトを作るときは、`src/data/template.ts` の `templateMode` を `false` にする。

これで次が消える。中身の並びは変わらない。

- 各ページ上部の「種類を選び直す」と、アーティスト用のプレビュー表示

`false` にすると、フッターの「このサイトと同構成のWebサイト作成をご希望の方へ」、「フォームを開く」、「メールで連絡する」が動く。`true` のあいだは、これらのボタンは押せない。

### 1-2. セクションの着脱（`src/app/artist/page.tsx`）

アーティスト用は、セクションを上から並べるだけです。並び替えや非表示は **1行の移動／コメントアウト** で完了します。

```tsx
<Hero />
<Profile />
<News />
<Schedule />
{/* <Discography /> */}
<Media />
<Contact />
```

ナビの項目は `src/data/frames.ts` の、選んだ種類の `nav` を、出したセクションに合わせて揃えてください。

### 1-3. 各ブロックの文言・予定を書き換える

本文は **そのコンポーネントファイルの先頭** にあります。該当ファイルを開いてダミーデータを差し替えます。

| ファイル | 内容 |
| --- | --- |
| `src/data/site.ts` | 氏名、サイトタイトル、SNS、制作担当メール |
| `src/components/layout/Header.tsx` | ナビゲーション |
| `src/components/layout/Footer.tsx` | フッター・制作相談リンク |
| `src/components/sections/Hero.tsx` | メインビジュアル、氏名、肩書き、キャッチコピー |
| `src/components/sections/Profile.tsx` | 写真付きプロフィール、略歴 |
| `src/components/sections/News.tsx` | お知らせ（オプション） |
| `src/components/sections/Schedule.tsx` | 今後／これまでの予定 |
| `src/components/sections/Discography.tsx` | CD・録音・著書（オプション） |
| `src/components/sections/Media.tsx` | YouTube / 音源 |
| `src/components/sections/Contact.tsx` | 本人への問い合わせ |

問い合わせは次の2系統です。

- `Contact.tsx` … 本人への仕事の依頼（トップページ）
- `src/data/site.ts` の `creator` … サイト制作者への制作相談（`/consult`。フッターの小さなリンクからのみ）

運用・ドメイン費用のFAQはトップには出さず、制作相談ページにだけ表示します。制作相談を消す場合は `creator.enabled` を `false` にします。

日付は `YYYY-MM-DD` 形式です。本日以降は「今後の予定」、それより前は「これまでの予定」として自動分類されます。

### 1-4. 色を変える

カラーパレットは `src/app/globals.css` の `:root` にまとめています。`--brand`（アクセント）、`--background`、`--ink` などを変えるとサイト全体に反映されます。

### 1-5. 画像を差し替える

画像は `public/images/` に置き、各セクション先頭のデータで `/images/ファイル名.jpg` のように指定します。

```
public/images/
  hero.jpg        # ファーストビュー（横長推奨）
  profile.jpg     # プロフィール写真
  flyer-1.jpg     # 公演フライヤー（任意）
```

### 1-6. 確認してデプロイする

```bash
npm run dev    # 見た目の確認
npm run build  # 本番ビルドが通ることを確認
```

問題なければ GitHub に push し、Vercel へ連携します。

---

## 2. GitHub Template Repository として使う方法

このリポジトリをテンプレート化すると、依頼者ごとに「空の履歴から」新しいリポジトリを作れます。

### 2-1. テンプレートにする（初回のみ）

1. GitHub でこのリポジトリの **Settings** を開く
2. **General** の **Template repository** にチェックを入れる

### 2-2. 新しいサイト用リポジトリを作る

1. リポジトリページ右上の **Use this template** → **Create a new repository**
2. Owner / Repository name を入力して作成する
3. クローンして各セクション先頭のデータと `public/images/` を差し替える

CLI の場合:

```bash
gh repo create <新しいリポジトリ名> --template <owner>/<このテンプレートのリポジトリ名> --public --clone
```

プライベートで納品する場合は `--private` を使ってください。

---

## 3. Vercel へのデプロイとドメイン

Hobby プラン（無料枠）で個人の公式サイト規模なら、通常はこのまま公開できます。

### 3-1. デプロイ手順

1. [Vercel](https://vercel.com) にサインインする（GitHub アカウント連携が簡単です）
2. **Add New… → Project** から、対象の GitHub リポジトリを Import
3. Framework Preset が Next.js になっていることを確認し、**Deploy** を押す
4. 完了すると `https://<プロジェクト名>.vercel.app` で公開されます

以降は `main`（または連携したブランチ）へ push するたびに自動デプロイされます。

### 3-2. 無料ドメイン（`.vercel.app`）で運用する

- 追加費用はかかりません
- SSL（HTTPS）も自動で付与されます
- 名刺やチラシに載せるURLとしてはやや長いですが、まずはこのままで問題ありません

独自ドメインがまだ決まっていない依頼者には、この無料URLで先行公開できます。

### 3-3. 独自ドメインを設定する

Vercel Hobby でも独自ドメインの接続は可能です。ドメインそのものの取得・更新費だけが別途かかります。

1. ドメイン登録事業者（お名前.com、Google Domains 後継、Cloudflare など）でドメインを取得する
2. Vercel の対象プロジェクト → **Settings → Domains** にドメインを追加する
3. 画面の指示どおり、登録事業者側に DNS レコード（A / CNAME など）を設定する
4. 発行まで数分〜48時間かかることがあります。完了後は HTTPS が自動で有効になります

費用の目安:

| 項目 | 目安 |
| --- | --- |
| Vercel Hobby（ホスティング / SSL） | 無料 |
| `.vercel.app` サブドメイン | 無料 |
| 独自ドメインの取得・更新 | 年間およそ 1,000〜3,000円（TLDによる） |
| 別途サーバー契約 | 不要（Vercel がホスティング） |

アクセスが非常に多い、またはチーム機能が必要になった場合のみ、Vercel の有料プランを検討してください。

---

## ディレクトリ構成（主要部分）

```
src/
  app/page.tsx                 # セクションを並べるだけ
  app/consult/page.tsx         # 制作担当への問い合わせ
  data/site.ts                 # 氏名・SNS・制作担当メール
  components/
    layout/Header.tsx
    layout/Footer.tsx
    sections/Hero.tsx
    sections/Profile.tsx
    sections/News.tsx
    sections/Schedule.tsx
    sections/Discography.tsx
    sections/Media.tsx
    sections/Contact.tsx
public/images/
```

案件ごとに該当コンポーネントを直接編集してください。共通化が必要になったら、その時点でデータ層を足します。
