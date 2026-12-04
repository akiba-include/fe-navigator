FE Navigator 6.0 — Cloud Arcade PWA

【移行前】
Ver.5で「設定 → 今すぐ同期」を行い、同期済みと表示されることを確認。
念のため「JSONでバックアップ」も保存。バックアップはGitHubに絶対アップロードしない。

【GitHub Pagesで公開】
1. https://github.com/new で fe-navigator という Public リポジトリを作成。
2. Add file → Upload files から、このフォルダ内の6つの公開用ファイル（index.html、manifest.webmanifest、sw.js、icon-192.png、icon-512.png、icon-maskable.png）をリポジトリ直下へアップロード。README.txtは任意。ZIPそのものはアップロードしない。
3. Commit changes を押す。
4. Settings → Pages → Build and deployment → Source: Deploy from a branch → main → /(root) → Save。
5. Pages画面に表示された公開URLを開く。

【同期】
公開URLは以前のHTMLと保存場所が異なります。設定 → クラウド同期に、同じSupabase Project URL、Publishable key、メールアドレス、パスワードを入力してログイン。
同期の選択画面が出た場合、Ver.5で同期済みのデータがあることを確認してから「クラウドをこの端末に反映」を選択。空の新端末のデータをクラウドに上書きしないよう注意。
問題を1問解いて同期し、別端末で確認。
SQLの再実行や新しいSupabaseプロジェクトは不要。

【Android】
Chromeで公開URLを開き、アプリ内のインストールボタン、またはChromeの︙ → ホーム画面に追加／アプリをインストール。表示名は端末により異なる。
初回のオンライン読み込み後は、アプリ本体とオリジナル問題をオフラインでも利用可能。公式PDF・動画・クラウド同期はネット接続が必要。同期はアプリを開いている間に行われる。

【注意】
GitHub FreeのPagesを使う場合は公開リポジトリ。ソースとサイトは誰でも閲覧可能。
個人の履歴・ログイン情報・秘密鍵はアップロードしない。学習データは従来のSupabaseの認証/RLSとローカルストレージに保存される。公開前に自分のRLS設定を確認する。
別端末で同時に編集した場合は競合時に選択が必要（自動結合はしない）。
今後更新する場合は公開用ファイルを同じリポジトリで更新する。sw.jsのキャッシュ名もバージョンごとに変更する。
