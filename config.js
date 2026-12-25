/* The address of the Firebase Realtime Database that connects the phones to the big screen.
   It is safe to be public: the database rules only allow small messages inside a four-letter room.
   Leave it empty ("") and the games still work on one shared screen. */
window.GAME_DB = "https://bad-guesses-default-rtdb.europe-west1.firebasedatabase.app/";
