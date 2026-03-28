# Share to Telegram — Chrome Extension

Share web content to Telegram via the [official sharing URL](https://core.telegram.org/widgets/share). Opens the Telegram app (or Telegram Web) so you can pick a recipient — **no bot token or configuration needed**.

## Features

| Action                  | How                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------ |
| **Share current page**  | Click the extension icon, or right-click → _Share this page to Telegram_             |
| **Share selected text** | Select text, then click the icon or right-click → _Share this selection to Telegram_ |
| **Share a link**        | Right-click on any link → _Share this link to Telegram_                              |
| **Share an image**      | Right-click on any image → _Share this image to Telegram_                            |

All sharing opens `https://t.me/share/url?url=...&text=...` in a new tab, which hands off to Telegram for delivery.

![Context menu showing Share to Telegram submenu with share options](screenshot-context-menu.png)

## Install

1. Clone or download this repository.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the project folder.
5. The Telegram icon appears in your toolbar — you're ready to share.

No API tokens, no settings page, no accounts to configure.

## How It Works

The extension uses Telegram's official [Share Button API](https://core.telegram.org/widgets/share):

```
https://t.me/share/url?url={url}&text={text}
```

Both `url` and `text` are URL-encoded. When you open this link, Telegram lets you pick a chat, group, or channel to forward the content to.

## Project Structure

```
manifest.json        Chrome extension manifest (Manifest V3)
background.js        Service worker — context menus, icon click, share logic
content_script.js    Captures selected text from the active page
tg.png               Extension icon
```

## Credit

Inspired by [Send to Telegram for Google Chrome](https://github.com/phguo/Send-to-Telegram-Chrome-Extension) by [@phguo](https://github.com/phguo).

## License

MIT
