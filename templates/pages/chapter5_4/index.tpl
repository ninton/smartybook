<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<title>{$siteName}</title>
<link href="css_05_04/check.css" rel="stylesheet" type="text/css" />
</head>
<body>
<div id="portal-page">
  {* ヘッダーはじまり *}
  <div id="header">
    <h1 id="site-title"><a href="{$homeURL}">{$siteName} : {$smarty.now}</a></h1>
    <h2 id="site-description">{$siteDescription}</h2>
  </div>
  {* ヘッダーおわり *}
  {* メインはじまり *}
  <div id="main" class="clearfix">
    {* Twitterはじまり *}
    <div id="twitter">
      <h3 class="corner-title">Twitter</h3>
      <div id="twitter1">
        <div id="prof">
          <p><img alt="プロフィール画像" src="{$tweetList[0]->user->profile_image_url}" /><br><a href="https://twitter.com/{$tweetList[0]->user->screen_name}">{$tweetList[0]->user->screen_name}</a></p>
        </div>
      </div>
      <div id="twitter2">
        <div class="status">
        {foreach from=$tweetList item=tweet}
          <div class="status-body">
            <p>{$tweet->text|escape|nl2br}</p>
          </div>
        {foreachelse}
          <div class="status-body">
            <p>発言はありません。</p>
          </div>
        {/foreach}
        </div>
      </div>
    </div>
    {* Twitterおわり *}
    {* Photoはじまり *}
    <div id="photo">
      <h3 class="corner-title">Photo</h3>
      
      {section loop=$picture name="pct" max="2"}
      <div class="entry">
        <h4>{$picture[pct].title|escape}</h4>
        <div class="entry-body">
          {if $picture[pct].image}<p><img alt="{$picture[pct].title|escape}" src="{$picture[pct].image}" /></p>{/if}
          <p>{$picture[pct].text|escape|nl2br}</p>
        </div>
        <div class="entry-date"><p>{$picture[pct].time|date_format:"%Y-%m-%d %H:%M:%S"}</p></div>
      </div>
      {sectionelse}
      <div class="entry">
        <div class="entry-body">
          <p>記事はありません。</p>
        </div>
      </div>
      {/section}
    </div>
    {* Photoおわり *}
    {* Linkはじまり *}
    <div id="link">
      <h3 class="corner-title">Link</h3>
      <ul>
        {foreach from=$data item="link" name="link"}
        {if $link.category eq "Link"}
        <li><a href="{$link.text|escape|nl2br}">{$link.title|escape}</a></li>
        {/if}
        {foreachelse}
        <li>リンクはありません。</li>
        {/foreach}
      </ul>
    </div>
    {* Linkおわり *}
  </div>
  {* メインおわり *}
  {* フッターはじまり *}
  <div id="footer">
    <address>
    copyright 2008 {$siteName} All rights reserved.
    </address>
  </div>
  {* フッターおわり *}
</div>
</body>
</html>
