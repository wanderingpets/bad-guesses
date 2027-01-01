# Bad Guesses

Five party games about being confidently wrong. Everybody plays on their own phone, with or without a TV.

- **Sticker Shock**: guess what things cost. 195 things in 11 topics, and a cash register that has something to say about your guess.
- **Fat Chance**: guess the calories. 307 foods in 13 topics, and a kitchen scale with the same problem.
- **Pecking Order**: one friend secretly ranks five things, everyone else predicts the order. 271 lists: funny, personality, roasting, arts, food, travel, dating, pet peeves, what if, throwbacks and work, or write your own.
- **Under Wraps**: twenty questions. One of you hides something under a sheet, everybody else asks yes or no questions, and every answer puts something new on the stage: it breathes, it grows, somebody sets out a fork. 368 secrets, or hide your own.
- **Sick Day**: the one where you are all on the same team. Four ridiculous bugs are loose in a town called Gesundheit, everybody moves at the same time, and you win or lose together.

**Play:** https://wanderingpets.github.io/bad-guesses/

**Just phones:** one person opens the link, picks a game, types a name and taps "Send the link". Everybody else opens it and types theirs.

**On the TV:** open the link on a laptop, pick a game and cast the tab. Everybody scans the code with their phone. Already playing on phones? Open the link on the laptop, type the room code and choose "Put the board up here". The game moves over, scores included.

**Scoring, Sticker Shock and Fat Chance:** nail it for 10 points, otherwise the closest guess gets 5. After every round the guesses land on a line one at a time, farthest first, closest last. Then the trash talk: everybody gets a line of their own on their phone, made from their own guess, and the TV picks a victim out loud. A game covers a handful of topics with a few questions each (15 questions: 5 topics, 3 each), or pick your own topics in the menu.

**Scoring, Pecking Order:** drag the five cards into order. Everybody scores, up to 100. It is a weighted standard deviation: how far your cards ended up from where they belong, with number 1 counting five times as much as number 5. Random guessing averages 33. The reveal shows everybody's list, with a silhouette from the right spot to where each person put it.

**Scoring, Under Wraps:** a secret is worth 100 points. Every question hands 4 of them from whoever guesses it to whoever is keeping it. A wrong guess uses up a question. After 20 questions everybody gets one last guess, and if nobody has it the keeper takes all 100.

**A round of Pecking Order:** everybody ranks at the same time, the friend in the hot seat included, and one tap locks it in. You can unlock until the reveal, which comes three seconds after the last person is in. "New list" swaps the list and keeps the person. Everybody gets the hot seat, and whoever missed out in a game that got cut short goes first in the next one.

**How Sick Day works:** every day you pick a place on your phone. Treat it to knock a bug out (two of you clear it completely) or swab it for the cure: the sicker the place, the more samples. At night the bugs spread to the places with a cloud. Three bugs and one more coming, and the place blows up: everything next door gets one too, and the town's fever goes up a degree. Spend the night next to three bugs and you catch it, which means one step a day and acting it out in real life until somebody healthy comes by. Collect enough samples to cure all four before the fever hits 106.6. Everybody has a job with a power of its own. The difficulty is set by simulation: on Flu, practice teams win about two out of three, from two people to twelve, in eight or nine days.

**Results take their time.** The reveal goes one step at a time, then the gossip starts: three things worth saying about that round, like "Turn Marcus's list upside down and it scores 91 instead of 4." Pecking Order then goes on by itself after 20 seconds, unless somebody taps Wait. In the other games a result stays up until everybody has tapped Next, or ten seconds after half of you (or the host) have. The button on the TV moves on right away.

**The end:** who was closest on average, or whose secret held out the longest. Then three more pages. The TV turns them by itself, and phones get each one after the TV has shown it. Every number in there is calculated from what people really did.

- Sticker Shock and Fat Chance: the statistical roast (one for every player), a report card with a grade for every player in every topic, and the awards (Professor of Groceries, Banned from Cars and gas, Group brain).
- Pecking Order: the statistical roast, the Henhouse awards, and a grid of who knows who. Some of that is measured against all 120 ways to order five things.
- Sick Day: who did the most for the town, the statistical roast, and the town awards (Employee of the month, Human petri dish, Biggest health hazard).

## How it works

It is a plain web page. No accounts and nothing to install. One device runs the game, and a Firebase Realtime Database passes small messages between it and the phones, inside a four-letter room. If the device running the game goes quiet, any phone can take over.

- `index.html`: all five games
- `config.js`: the address of that database
- `qr.js`: draws the join code ([qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), MIT license)

Sticker Shock and Fat Chance only use things with a real photo. Photos load from [Wikimedia Commons](https://commons.wikimedia.org). Who took each one, and its license, is under "Photo credits" on the front page, or tap any photo during a game. Every price and calorie count links to its source in the in-game answer key.
