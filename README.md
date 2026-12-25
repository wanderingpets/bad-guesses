# Bad Guesses

Three party games about being confidently wrong, for one big screen and everybody's phone.

- **Sticker Shock**: guess what things cost.
- **Fat Chance**: guess the calories.
- **Pecking Order**: one friend secretly ranks five things, everyone else predicts the order.

**Play:** https://wanderingpets.github.io/bad-guesses/

1. Open the link on the TV or a laptop and pick a game.
2. Everyone scans the code with their phone and types a name.
3. The first phone in gets the Start button.

No TV? Open it on one phone, pick a game, and tap "Play on this phone too".

## How it works

It is a plain web page. No build step on the server, no accounts. A Firebase Realtime Database passes small messages between the big screen and the phones, inside a four-letter room.

- `index.html`: all three games
- `config.js`: the address of that database
- `qr.js`: draws the join code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT license)
- `p/`: product photos

Every price and calorie count links to its source in the in-game answer key.
