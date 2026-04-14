# TabWord

**A hidden word is lurking in your current tab. Six guesses. No hints.**

TabWord is a Chrome extension that turns any webpage into a word puzzle. Every time you open a new site, a valid 5-letter word is silently pulled from the page's content. Your job: figure out what it is in six guesses or fewer.

---

## How It Works

1. Open any webpage
2. Click the TabWord icon in your Chrome toolbar
3. Guess the hidden 5-letter word pulled from that page
4. Green = correct letter, correct position
5. Yellow = correct letter, wrong position
6. Gray = letter not in the word

The word is consistent for a given site per day — same domain, same word, all day. Come back tomorrow for a new one.

---

## Features

- **Page-sourced words** — the mystery word is always pulled from real content on your current tab
- **Daily consistency** — same site gives the same word all day, resets at midnight
- **Full keyboard tracking** — letter colors update as you guess
- **Stats** — win %, current streak, best streak, guess distribution
- **Shareable results** — copy your emoji grid to paste anywhere
- **Persistent state** — close and reopen mid-game, your progress is saved
- **No account required** — everything stored locally in your browser

---

## Installation

### From the Chrome Web Store
Search for **TabWord** or use the direct link *(coming soon)*.

### Load Unpacked (Developer Mode)
1. Download or clone this repo
2. Go to `chrome://extensions`
3. Enable **Developer mode** (top right toggle)
4. Click **Load unpacked**
5. Select the `tab-wordle` folder
6. Open any webpage and click the TabWord icon

---

## Permissions

| Permission | Why |
|---|---|
| `activeTab` | Read the current tab to extract page text |
| `scripting` | Inject content script to pull words from the page |
| `storage` | Save game state and stats locally in your browser |

No data ever leaves your device. No analytics. No tracking. No accounts.

---

## Tech Stack

- Manifest V3 Chrome Extension
- Vanilla HTML / CSS / JavaScript
- `chrome.storage.local` for persistence
- Content script for page text extraction
- Deterministic word selection via hostname + date hash

---

## Word List

TabWord uses a curated list of common 5-letter English words. The extension filters all text on the current page against this list, then picks one word using a deterministic hash of the site's hostname and today's date. This means:

- Words are always real, guessable English words
- Technical junk (`tbody`, `https`, class names) is never selected
- The same site always gives the same word on the same day

---

## Privacy

TabWord reads the text content of your active tab solely to select a puzzle word. This data is never stored, transmitted, or shared. See [PRIVACY.md](PRIVACY.md) for full details.

---

## Roadmap

- [ ] Hard mode (must use confirmed letters in subsequent guesses)
- [ ] Hint system (reveal one letter for a penalty)
- [ ] Custom word list option
- [ ] New Tab page mode

---

## License

MIT License. See [LICENSE](LICENSE) for details.

---

*Built by Adrian O'Shea. Part of a series of small, sharp Chrome extensions.*
