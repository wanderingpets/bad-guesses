# Bad Guesses

Four party games about being confidently wrong. Everybody plays on their own phone, with or without a TV.

- **Sticker Shock**: guess what things cost.
- **Fat Chance**: guess the calories.
- **Pecking Order**: one friend secretly ranks five things, everyone else predicts the order. 271 lists: funny, personality, roasting, arts, food, travel, dating, pet peeves, what if, throwbacks and work, or write your own.
- **Under Wraps**: twenty questions. One of you hides something under a sheet, everybody else asks yes or no questions, and every answer puts something new on the stage: it breathes, it grows, somebody sets out a fork. 368 secrets, or hide your own.

**Play:** https://wanderingpets.github.io/bad-guesses/

**Just phones:** one person opens the link, picks a game, types a name and taps "Send the link". Everybody else opens it and types theirs.

**On the TV:** open the link on a laptop, pick a game and cast the tab. Everybody scans the code with their phone. Already playing on phones? Open the link on the laptop, type the room code and choose "Put the board up here". The game moves over, scores included.

**Scoring, Sticker Shock and Fat Chance:** nail it for 10 points, otherwise the closest guess gets 5. After every round the guesses land on a line one at a time, farthest first, closest last.

**Scoring, Pecking Order:** drag the five cards into order. Everybody scores, up to 100. It is a weighted standard deviation: how far your cards ended up from where they belong, with number 1 counting five times as much as number 5. Random guessing averages 33. The reveal shows everybody's list, with a silhouette from the right spot to where each person put it.

**Scoring, Under Wraps:** a secret is worth 100 points. Every question hands 4 of them from whoever guesses it to whoever is keeping it. A wrong guess uses up a question. After 20 questions everybody gets one last guess, and if nobody has it the keeper takes all 100.

**Results take their time.** The reveal goes one step at a time, then the gossip starts: three things worth saying about that round, like "Turn Marcus's list upside down and it scores 91 instead of 4." A result stays up until everybody has tapped Next, or ten seconds after half of you (or the host) have. The button on the TV moves on right away.

**The end:** who was closest on average, or whose secret held out the longest. Pecking Order adds three more pages: the statistical roast (one for every player), the Henhouse awards, and a grid of who knows who. The TV turns the pages by itself, and phones get each one after the TV has shown it. Every number in there is calculated from what people really did, some of it against all 120 ways to order five things.

## How it works

It is a plain web page. No accounts and nothing to install. One device runs the game, and a Firebase Realtime Database passes small messages between it and the phones, inside a four-letter room. If the device running the game goes quiet, any phone can take over.

- `index.html`: all four games
- `config.js`: the address of that database
- `qr.js`: draws the join code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT license)

Sticker Shock and Fat Chance only use things with a real photo. Photos load from [Wikimedia Commons](https://commons.wikimedia.org). Who took each one, and its license, is under "Photo credits" on the front page, or tap any photo during a game. Every price and calorie count links to its source in the in-game answer key.
