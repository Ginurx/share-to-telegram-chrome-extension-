var show_badge_text = function(color, text, timeout) {
    chrome.action.setBadgeBackgroundColor({ color: color });
    chrome.action.setBadgeText({ text: text });
    setTimeout(function() {
        chrome.action.setBadgeText({ text: '' });
    }, timeout * 1000);
},

share_to_telegram = function(tab, selection) {
    var shareUrl, shareText;

    if (selection) {
        // Sharing selected text (or a link/image URL from context menu)
        shareUrl = tab.url;
        shareText = selection.substring(0, 512) + '\n\n' + tab.title;
    } else {
        // Sharing current page
        shareUrl = tab.url;
        shareText = tab.title;
    }

    var tgUrl = 'https://t.me/share/url'
        + '?url=' + encodeURIComponent(shareUrl)
        + '&text=' + encodeURIComponent(shareText);

    chrome.tabs.create({ url: tgUrl });
    show_badge_text('#006400', '✓', 2);
},

setup_context_menus = function() {
    var ctxs = ['page', 'link', 'image', 'selection'];
    chrome.contextMenus.removeAll();
    for (var i = 0; i < ctxs.length; i++) {
        chrome.contextMenus.create({
            title: 'Share this ' + ctxs[i] + ' to Telegram',
            contexts: [ctxs[i]],
            id: 'ctx:' + ctxs[i]
        });
    }
};

// Toolbar icon click: share current page (with selected text if any)
chrome.action.onClicked.addListener(function(tab) {
    chrome.tabs.sendMessage(tab.id, { method: 'selection' }, function(text) {
        // If content script is unavailable (e.g. chrome:// pages), ignore error
        if (chrome.runtime.lastError) {
            share_to_telegram(tab, '');
            return;
        }
        share_to_telegram(tab, text);
    });
});

// Context menu click handler
chrome.contextMenus.onClicked.addListener(function(info, tab) {
    if (info.menuItemId === 'ctx:page') {
        share_to_telegram(tab, '');
    } else if (info.menuItemId === 'ctx:link') {
        share_to_telegram(tab, info.linkUrl);
    } else if (info.menuItemId === 'ctx:image') {
        share_to_telegram(tab, info.srcUrl);
    } else if (info.menuItemId === 'ctx:selection') {
        share_to_telegram(tab, info.selectionText);
    }
});

// Set up context menus on install/update
chrome.runtime.onInstalled.addListener(function() {
    setup_context_menus();
});
