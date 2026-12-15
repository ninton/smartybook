<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>詳細ページ | {$siteName}</title>
<link href="css/check.css" rel="stylesheet" type="text/css" />
</head>
<body>
<div id="entry-page">
  {* ヘッダーはじまり *}
  <div id="header">
    <h1 id="site-title"><a href="{$homeURL}"><img src="images/page_title.gif" alt="{$siteName}" /></a></h1>
  </div>
  {* ヘッダーおわり *}
  {* メインはじまり *}
  <div id="main" class="clearfix">
    {* パンくず *}
    <div id="topicPath"><p><a href="{$homeURL}">Home</a> &gt; {$category|escape}</p></div>
    {* コンテンツはじまり *}
    <div id="contents">
      <div id=notice>
        <h2>告知</h2>
        <p>{$notice}</p>
      </div>
      {* エントリーはじまり *}
{foreach from=$data item="topic" name="article"}
<div class="entry">
    <h2 class="entry-title">{$topic.title|escape}</h2>
    <div class="contents-body">
        {if $topic.image}<p><img alt="" src="{$topic.image}" /></p>{/if}
        <p>{$topic.text|escape|nl2br}</p>
    </div>
    <div class="entry-date"><p>{$topic.time|date_format:"%Y-%m-%d %H:%M:%S"}</p></div>
</div>
{foreachelse}
<div class="entry">
    <div class="contents-body"><p>記事はありません。</p></div>
</div>
{/foreach}
      {* エントリーおわり *}
      {* ページナビゲーションはじまり *}
      <div class="page-nav"><a href="#entry-page">ページトップに戻る</a></div>
      {* ページナビゲーションおわり *}
    </div>
    {* コンテンツおわり *}
    
    <div id="side-area-1">
      <h2 class="side-area-1-title">メニュー</h2>
      <ul>
      {section name="menu" loop=$categories}
        {if $categories[menu] neq "Notice"}
          <li><a href="contents.php?category={$categories[menu]}">{$categories[menu]}</a></li>
        {/if}
      {/section}
      </ul>
      <h2 class="side-area-1-title">バナー</h2>
      <p>
        {insert_noticeText2 siteName=$siteName nocache}
      </p>
      {* ここでFlashウィジェットを表示していましたが、Flashは廃止されたため削除しました *}
    </div>

    
  </div>
  {* メインおわり *}
  {* フッターはじまり *}
  <div id="footer">
    <address>
    copyright 2007 {$siteName} All rights reserved.
    </address>
  </div>
  {* フッターおわり *}
</div>
</body>
</html>
