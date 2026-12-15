<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>投稿完了 | 管理画面</title>
<link href="css/check.css" rel="stylesheet" type="text/css" />
</head>
<body>
<div id="entry-page">
  {* ヘッダーはじまり *}
  <div id="header">
    <h1 id="site-title"><a href="{$adminURL}"><img src="images/system_title.gif" alt="投稿完了 | 管理画面" /></a></h1>
  </div>
  {* ヘッダーおわり *}
  {* メインはじまり *}
  <div id="main">
    <div id="navigation"><p><a href="{$homeURL}">サイト閲覧</a> | 管理画面</p></div>
  {* 情報パネルはじまり *}
  <div class="panel">
    <div class="header">
      <h2>投稿が完了しました</h2>
    </div>
    <div class="contents">
            <p class="message">
      {if $flag}
        記事が保存されました。<br>続いて入力を行う場合は、「入力フォームへ戻る」ボタンを押してください。 / <a href="admin.php?lo=ok">ログアウトする</a>
      {else}
        <span class="attention">書き込みに失敗しました。 / <a href="admin.php?lo=ok">ログアウトする</a></span>
      {/if}
            </p>
      <p><a href="{$adminURL}"><img src="./images/form_btn_end.gif" alt="戻る" width="155" height="24" /></a></p>
    </div>
  </div>
  {* 情報パネルおわり *}
  {* ページナビゲーションはじまり *}
  <div class="page-nav"><a href="#entry-page">ページトップに戻る</a></div>
  {* ページナビゲーションおわり *}
  </div>
  {* メインおわり *}
  {* フッターはじまり *}
  <div id="footer">
    <address>
    copyright {$siteName} All rights reserved.
    </address>
  </div>
  {* フッターおわり *}
</div>
</body>
</html>
