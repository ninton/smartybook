<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{$siteName}</title>
<link href="css/check.css" rel="stylesheet" type="text/css" />
</head>
<body>
<div id="top-page">

  {* ヘッダーはじまり
  <div id="header">
    <div id="intro">
      <h1 id="site-title"><a href="{$homeURL}"><img src="images/top_title.gif" alt="{$siteName}" /></a></h1>
      <div id="index">
        <h2 class="categories"><img alt="カテゴリー" src="images/top_menu_categories.gif" /></h2>
{section name="menu" loop=$categories}
    {if $smarty.section.menu.first}<p class="index-menu-area">{/if}
    <a href="contents.php?category={$categories[menu]}">{$categories[menu]}</a>
    {if !$smarty.section.menu.last}
         / 
    {else}
        </p>
    {/if}
{/section}
      </div>
    </div>
  </div>
  ヘッダーおわり *}

  {* ヘッダーはじまり *}
  <div id="header">
    <h1 id="site-title"><a href="{$homeURL}"><img src="images/page_title.gif" alt="{$siteName}" /></a></h1>
  </div>
  {* ヘッダーおわり *}

  {* メインはじまり *}
  <div id="main" class="clearfix">
    {* パンくず *}
    <div id="topicPath"><p>Home</p></div>
    {* コンテンツはじまり *}
    <div id="contents">
      <div id=notice>
        <h2>告知</h2>
        <p>{$notice}</p>
      </div>
      {* エントリーはじまり *}
{foreach from=$data item="topic" name="article"}
{if $topic.category neq "Notice"}
<div class="entry">
    <h2 class="entry-title">{$topic.title|escape}</h2>
    <div class="contents-body">
        {if $topic.image}<p><img alt="" src="{$topic.image}" /></p>{/if}
        <p>{$topic.text|escape|nl2br}</p>
    </div>
    <div class="entry-date"><p>{$topic.time|date_format:"%Y-%m-%d %H:%M:%S"}</p></div>
</div>
{/if}
{foreachelse}
<div class="entry">
    <div class="contents-body"><p>記事はありません。</p></div>
</div>
{/foreach}
      {* エントリーおわり *}
      {* ページナビゲーションはじまり *}
      <div class="page-nav"><a href="#top-page">ページトップに戻る</a></div>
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
