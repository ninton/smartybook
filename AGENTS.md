# AI Agent Guidelines

このリポジトリは『Smarty動的Webサイト構築入門』のサンプルコードを、PHP 8.6 / Smarty 5 / CI運用環境へモダン化・リファクタリングするプロジェクトです。

---

## 1. 開発方針・変更原則 (Core Principles)

- **マイクロコミット/マイクロPRの徹底**
  - 変更は可能な限り小さく（原則 5〜30 行程度）保ち、1つの関心事（Issue/Task）ごとに分離する。
- **既存の挙動（ゴールデンマスター）の維持**
  - リファクタリング時は表示結果や既存ロジックの挙動を破壊しない。
  - テスト（PHPUnit / Golden Master Test）および静的解析（PHPStan）がパスすることを確認する。
- **段階的な型導入**
  - PHPDoc 情報を優先して native type hinting（引数・戻り値の型宣言）へ昇格させる。

---

## 2. ブランチ運用

- AI は `main` ブランチに直接コミットしてはいけない
- ユーザーが「コミットしてください」とだけ依頼した場合でも、現在ブランチが `main` なら必ず新規作業ブランチを作成してからコミットする
- 直接 `main` にコミットしてよいのは、ユーザーが明示的に「main に直接コミットしてください」と指示した場合のみとする
- 作業ブランチは原則として最新の `main` から作成する
- push / PR 作成の依頼がある場合は、作業ブランチを push して PR を作成する

---

## 3. コミットメッセージ規則

- コミットメッセージは英語で記述する
- Conventional Commits を使用する
  - `feat`, `fix`, `build`, `ci`, `refactor`, `perf`, `test`, `docs`, `style`, `chore`, `revert`
- 破壊的変更は `!` と `BREAKING CHANGE` を使用する
- Subject の動詞は必要に応じて次を優先する
  - `improve`, `change`, `update`, `upgrade`, `remove`, `delete`, `cleanup`, `move`, `rename`

---

## 4. Smarty テンプレート（.tpl）と PHP の責務分離ルール

1. **スーパーグローバル系のテンプレート直接参照は原則禁止**
   - `.tpl` 内で `$smarty.get`、`$smarty.post`、`$smarty.cookies`、`$smarty.request`、`$smarty.session`、`$smarty.server`、`$smarty.env` を直接参照しないでください。
   - 入力値・セッション・リクエスト情報・環境依存の値は PHP 側で取得・検証・整形し、`assign()` で必要な値だけを渡してください。

2. **PHP 定数（`$smarty.const`）の扱い**
   - 静的解析や参照追跡・IDE 支援のしやすさを優先し、PHP 定数は必要に応じて PHP 側で扱い、テンプレートへ渡す構成を基本としてください。

3. **`$smarty.capture` の安易な利用を避ける**
   - 部分描画の退避や文字列加工・正規表現と組み合わせた `$smarty.capture` はテンプレートの肥大化・複雑化を招きやすいため、安易に使わず、テンプレート分割や PHP 側の構成見直しを検討してください。

4. **テンプレート内表示設定は `.conf`（`{config_load}`）へ**
   - テンプレート内に閉じる表示設定やラベル・レイアウト調整値は `.conf` に寄せ、PHP 側から `.conf` を参照しない前提を守ってください。

5. **`.tpl` だけで完結させない**
   - 表示に必要なデータ加工や状態判定、入力取得が必要な場合は、`.tpl` に押し込まず PHP 側（コントローラ・ヘルパー・DTO/アサイン処理など）の変更も含めて設計・修正してください。

## 5. 検証コマンド

変更を加えた際は、関連する検証コマンドを実行してエラーや警告がないことを確認する。

### PHP / Smarty

- `make smarty-lint`（SmartyLint）
- `make php-format-fix`（`php-cs-fixer` によるコードスタイル更新）
- `make php-lint`（PHPStan 静的解析）
- `make php-test`（Pest 単体テスト、Smarty テンプレートのコンパイルチェック）
- `make php-test-golden-master`（ゴールデンマスターテスト実行。接続先の `myapp_db` を削除・再作成します。破棄可能な検証環境でのみ実行する）
- `make vrt`（ビジュアルリグレッションテスト。実行前に接続先の `myapp_db` と CSV を初期化します。破棄可能な検証環境でのみ実行する）

※ `make php-test-golden-master-update`・`make vrt-update` は、意図した仕様変更・表示変更や期待値・基準画像の更新が明確な場合のみ使用し、原則として安易に実行しない。

### その他ファイル

- `make shellcheck`（Shell スクリプト Lint）
- `actionlint`（GitHub Actions 定義 Lint）
- `hadolint docker/php-web/Dockerfile`（Dockerfile Lint）
- `pnpm run format:fix .`（JS / CSS / MD / YAML / JSON フォーマット）
- `pnpm run lint:css:fix`（Stylelint 自動更新）
- `make vrt`（ビジュアルリグレッションテスト。実行前に接続先の `myapp_db` と CSV を初期化します。破棄可能な検証環境でのみ実行する）

## 6. AI 自動開発ループのラベル運用ルール

AI 自動開発ループ（Issue 監視・PR 作成・Copilot レビュー自動対応）で使用する GitHub ラベルとブランチ命名の運用ルールを定める。

### Issue 用ラベル

| ラベル           | 意味                                                                       |
| :--------------- | :------------------------------------------------------------------------- |
| ラベルなし       | 人間が作成中、または AI 自動処理の対象外                                   |
| `ai:ready`       | 実装計画が確定し、AI が着手してよい状態                                    |
| `ai:in-progress` | AI が実装・検証を進めている状態                                            |
| `ai:pr-opened`   | 対応する PR を作成済みの状態（PR マージ時に `Closes #<N>` で自動クローズ） |
| `ai:needs-human` | 検証失敗やエラーにより人間へ引き継いだ状態                                 |

### PR 用ラベル

| ラベル                                     | 意味                                                                      |
| :----------------------------------------- | :------------------------------------------------------------------------ |
| `ai:managed`                               | AI 自動開発ループが作成した PR（Copilot レビュー自動対応の対象）          |
| `ai:round-1` / `ai:round-2` / `ai:round-3` | Copilot レビュー自動対応の実施回数                                        |
| `ai:needs-human`                           | 3 回の対応後も未承認、またはコンフリクト・CI 失敗等で人間へ引き継いだ状態 |

### その他運用ルール

- ブランチ名は `ai/issue-<N>` に固定する。
- `ai:managed` かつ `ai:needs-human` が付いていない Open PR の同時上限は `1` とする。
- 自動マージ方式は `squash` を使用する。
