RESTORE THE LOST REEL — class activities
=========================================

START IT (laptop on the projector)
Double-click "Start activity.bat". It opens http://localhost:8777 in your browser (Chrome or Edge).
Keep the black window open while you use it; close it afterwards.
Press F for full screen. Turn the sound up.
(Opening index.html directly also works for the quiz, but recording and the camera need the .bat.)

1) FOLEY BATTLE (5 teams of 2, about 10 minutes)
Title screen > "Foley battle" (or the red card on the reels screen).
- Test the microphone first: "Test the microphone", allow it, make noise, and the bar jumps.
- Rename the teams if you like (click a name). Each team gets its own secret clip.
- Start the next team, then for each team:
    1 WATCH   "Play the clip (muted)": they see it once, with no sound.
    2 PERFORM "Ready to perform" > "Record the take": 3-2-1, then the clip plays again
              muted while they make the sounds. The laptop mic records it in sync.
              (Laptop stays silent while recording.) Redo the take if needed.
    3 REAL    "Reveal the real sound" plays the original with its sound and names the film.
  Space presses the main button each time. Esc goes back to the team list.
- "Screening & vote": "Play all takes" plays every team's dubbed clip back to back.
  Count raised hands with + and −, or "Open phone voting" if people joined on phones.
  "Reveal the winner" crowns the team with the most votes.
  Tick "After each take, play the real clip" to show the original after every team's version.
- "Save all takes as files" downloads each team's dubbed clip (.webm video with their sound)
  so you can put them on the slides. Takes are kept even if you refresh.
- "Clear all takes" before the real class if you practised.

USING A PHONE VIDEO INSTEAD OF THE LAPTOP MIC
- On the PERFORM step press "Play muted, no recording (phone films it)". Start filming on the
  phone BEFORE pressing it, so the phone hears the 3-2-1 countdown beeps.
- Send the video to the laptop (AirDrop, cable, Google Drive...), then "Upload the phone video"
  (or the "⬆ Video" button on a team's row). The site finds the three beeps and lines the
  sound up with the clip automatically. Press "Preview with the clip"; if it's off, nudge it
  with −0.5 / −0.1 / +0.1 / +0.5, then "Use this take".
- No beeps in the video? It starts at 0 s: nudge until it lines up.

LAPTOP MIC TIPS
- The page records raw sound (no noise cancelling, no voice levelling) and boosts it gently,
  so object sounds (knocks, paper, water) are kept.
- Windows can still clean the mic up underneath: Settings > System > Sound > your microphone
  (Microphone Array) > set "Audio enhancements" to Off (and "Voice clarity" off if you see it).
- The mic test shows which mic is used. "CABLE Output (VB-Audio)" is a virtual cable that hears
  nothing: pick "Microphone Array" in the list.

The clips (no spoken words; every sound can be made with voices and classroom objects):
  1 Calabash Brothers (1986): the halberd CLANGS off the Third Brother's copper body, sword swings,
    the general grunts, topples and thuds onto the rocks
  2 Big Fish & Begonia (2016): dolphin squeaks and cries, a wave crashing over the ship, the net
    splashing into the sea, the dolphin thrashing
  3 Three Monks (1980): the wooden-fish duel: fast knock-knock-knock, a sad sliding "hmm", then
    knocking again, faster
  4 Black Cat Detective (1984): handcuffs clicking shut, chains rattling and clanking, mice squeaking
    as they're dragged off
  5 Pleasant Goat and Big Big Wolf (2005): tiptoeing, creaky rope bridge, snoring
Props that help: metal water bottles or a pencil case (clang, clank), keys or a chain (rattle),
pencils on a desk or an empty bottle (knock), a water bottle (slosh, splash), paper or a jacket
(whoosh, crash of waves), desks (thud), voices (squeaks, grunts, sighs). Recipe: tools\make-foley.ps1.

THE QUIZ REELS
Reel 1 From Ink to Ne Zha (13), Reel 2 Japanese Animation (10), Reel 3 Fantastic Mr. Fox (10).
Fantastic Mr. Fox's short-answer and matching questions were turned into A–D questions whose
right answer uses the teammate's answer-key wording.

2) BE THE STUDIO (stop-motion finale, Nezha, 12 cards)
Reels screen > "Be the studio".
  1 Print the cards: ready-made PDF in print\Nezha flip book - 12 cards - 4 per Letter page.pdf
    (3 US Letter sheets, landscape, 4 cards each in a 2 x 2 grid, 0.3 in margins built in,
    dashed cut lines between cards; each card is about 5.1 x 3.9 in).
    Print at "Actual size" / 100%, single-sided, then cut along the dashed lines. Each card has a light grey Nezha pose and spear
    line that moves a little from card to card, so the 12 drawings line up into one leap.
  2 Shoot: students come up in card order and hold their card inside the gold box.
    Space = shoot, Backspace = retake. The faint image is the last frame (onion skin).
    No webcam? Photograph the cards with a phone and use "Add photos instead".
  3 Premiere: Space = play. "Save the film" downloads it.
  "Demo frames" fills in a sample Nezha so you can test the premiere.

3) THE QUIZ (optional, phones or team cards)
"Open the lobby" > players scan the QR code, or choose "Teams with cards". Leaderboards, podium.
The QR code opens the online join page (patrick131262.github.io/lostreel, from 05_Public\lostreel).
If that page can't be reached, the QR code opens the join page from this laptop instead
(192.168.x.x:8777/join): then phones must be on the same Wi-Fi as the laptop, and the activity must
be started with "Start activity.bat". The line under the QR code shows which one is in use.
"Testing? Open a test phone on this laptop" opens a phone page in a new tab for a quick test.

ADDING YOUR REEL (teammates)
Open content.js in any text editor and fill in Reel 2 or Reel 3, following the notes at the top.

CHECKING A SCREEN WITHOUT PLAYING (nothing is saved)
index.html?view=foley&takes=5&panel=vote   ?view=foley&panel=stage&team=1   ?view=cards
?view=finale&tab=premiere&demo=1&play=1    ?view=lobby&players=12   ?view=podium&players=12
