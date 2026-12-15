<h2 class="module-header">注目の記事</h2>

{foreach from=$featured_arr key=i item=entry}
    <div class="entry">
        <h3 class="entry-title"><a href="{$entry.url|escape:html}">{$entry.title|escape:html}</a></h3>
        <div class="contents-body">
            {if $entry.image ne ''}<p><img alt="" src="{$entry.image|escape:html}" /></p>{/if}
            {$entry.comment|mb_truncate:26|escape:html}
        </div>
        <div class="entry-date">{$entry.time|date_format:"%Y-%m-%d"}</div>
    </div>
{/foreach}
