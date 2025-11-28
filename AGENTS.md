# Repository Guidelines

## プロジェクト構成 / Project Structure
- ルート直下: 静的ページ (`home.html`, `info.html`, `menu.html`, `reservation-calendar.html`, `guest-info.html`, `booking-review.html`, `booking-complete.html`) と補助情報 `sitename.md` を配置。
- アセット: 現時点で専用ディレクトリなし。画像やCSS、JSを追加する場合は `assets/` 配下に `css/`, `js/`, `img/` を切り、HTMLから相対パスで参照すること。
- ドキュメント: 本ガイド (`AGENTS.md`) と要件メモ (`sitename.md`) が基礎資料。

## 開発・ビルド・実行コマンド / Build & Run
- ローカル閲覧: `python -m http.server 8000` をリポジトリ直下で実行し、`http://localhost:8000/home.html` から確認。
- 依存なし: 現状ビルド手順やパッケージ管理は不要。追加ツールを導入する場合は README に反映すること。

## コーディングスタイル / Coding Style
- HTMLはUTF-8、インデントは半角スペース2。閉じタグを省略せず記述。
- ファイル命名は英小文字・ハイフン区切り（例: `reservation-calendar.html`）。関連するCSS/JSも同じ命名パターンに合わせる。
- スタイル・スクリプトは原則外部ファイル化し、`<link>` と `<script src>` で読み込む。インラインは最小限。

## テスト方針 / Testing Guidelines
- 現状自動テストは未整備。UI追加時は主要ブラウザ（Chrome/Edgeの最新）で手動確認を行い、確認手順をPRに記載。
- 将来の自動化候補: Playwright でのE2Eテスト。導入時は `tests/` ディレクトリを新設し、`npm test` で実行できる形に統一。

## コミットとPR / Commits & Pull Requests
- コミットメッセージ: 英語の命令形で簡潔に（例: `Add booking calendar layout`）。関連Issueがあれば `Refs #123` を本文に追記。
- PR要件: 変更概要、確認手順（ブラウザ検証・スクリーンショットなど）、影響範囲を記載。UI変更は可能な限りBefore/After画像を添付。
- 小さく頻繁に: 大きな変更は機能単位で分割し、レビューしやすい差分に保つ。

## セキュリティと設定 / Security & Config
- 外部ライブラリ導入時はライセンスを確認し、最小限のCDN利用またはローカル配布を推奨。
- 環境依存設定（APIキー等）は現在不要。将来導入する場合は `.env` などに分離し、リポジトリには含めない。
