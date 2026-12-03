/*
  RESTORE THE LOST REEL — game content
  ------------------------------------
  Each presenter owns one REEL. A reel is a list of QUESTIONS; every question
  restores one frame of the film strip on the big screen.

  HOW TO ADD YOUR REEL (teammates):
  1. Find "reel2" or "reel3" below.
  2. Change title / cn / subtitle, and delete the line  placeholder: true,
  3. Fill "challenges" using the types shown in Reel 1:
       - "choice":    a question + 4 answers (A–D). Optional picture: media: { image: "media/x.jpg" }
       - "technique": the same, with a short muted clip: media: { video: "media/x.mp4", poster: "media/x.jpg" }
       - "fake":      4 statements, one is false
       - "order":     4–5 pictures to put in time order (oldest first)
     "answer" counts from 0 (A = 0, B = 1, C = 2, D = 3).
     "time" (optional) = seconds to answer. Default 20.
     "fact" = the WRITE IT DOWN line shown after the answer.
  4. Put pictures / clips in the  media  folder. Keep clips short (about 5 s) and
     720 px wide so nothing lags.
  5. Save, then refresh the page.
*/

window.ACTIVITY = {
  title: "Restore the Lost Reel",
  cn: "修复失落的胶片",
  story: "A century of moving pictures has been scrambled. Only this room can bring it back.",

  /* Where students' phones go when they scan the QR code (the published join page). */
  joinUrl: "https://patrick131262.github.io/lostreel/",
  /* If that page doesn't answer (not online, or no internet), the QR code sends phones to this laptop instead:
     phones must then be on the same Wi-Fi, and the activity must be started with "Start activity.bat". */

  reels: [
    {
      id: "reel1",
      title: "From Ink to Ne Zha",
      subtitle: "Chinese animation, 1941–2025",
      cn: "从水墨到哪吒",
      color: "#A23A2A",
      challenges: [
        {
          type: "choice", label: "Pop quiz",
          prompt: "Which is the highest-grossing animated film ever made?",
          media: { image: "media/still_nezha2.jpg" }, thumb: "media/still_nezha2.jpg",
          options: ["Frozen II", "Inside Out 2", "Ne Zha 2", "The Lion King (2019)"], answer: 2,
          fact: "Ne Zha 2 (China, 2025) made over $2 billion worldwide: the highest-grossing animated film ever."
        },
        {
          type: "choice", label: "Before film",
          prompt: "Chinese shadow puppets are cut from what?",
          media: { image: "media/still_piying.jpg" }, thumb: "media/still_piying.jpg",
          options: ["Painted leather", "Glass", "Clay", "Silk thread"], answer: 0,
          fact: "Shadow puppets (píyǐng): painted leather cut-outs moved on rods behind a lit screen, about 1,000 years old."
        },
        {
          type: "choice", label: "The pioneers",
          prompt: "Princess Iron Fan (1941) used rotoscoping. What is it?",
          media: { image: "media/still_pif.jpg" }, thumb: "media/still_pif.jpg",
          options: ["Tracing filmed actors frame by frame", "Painting on glass", "Moving clay models", "Drawing on a computer"], answer: 0,
          fact: "Rotoscoping: filming real actors, then tracing their movements frame by frame. Princess Iron Fan (1941) was Asia's first animated feature."
        },
        {
          type: "technique", label: "Name that technique",
          prompt: "How was this made?",
          media: { video: "media/magicbrush.mp4", poster: "media/still_magicbrush.jpg" }, thumb: "media/still_magicbrush.jpg",
          options: ["Rotoscoping", "Cel animation", "Stop-motion puppets", "Paper-cut"], answer: 2,
          fact: "Stop-motion: real puppets moved a little and photographed one frame at a time. Magic Brush (1955)."
        },
        {
          type: "choice", label: "Quick maths",
          prompt: "In stop-motion, how many photos make one second of film?",
          media: { image: "media/still_magicbrush.jpg" }, thumb: "media/still_magicbrush.jpg",
          options: ["6", "12", "24", "100"], answer: 2, time: 15,
          fact: "Film runs at 24 frames per second, so stop-motion needs 24 photos for every second on screen."
        },
        {
          type: "technique", label: "Name that technique",
          prompt: "How was this made?",
          media: { video: "media/mama.mp4", poster: "media/still_mama.jpg" }, thumb: "media/still_mama.jpg",
          options: ["Stop-motion puppets", "Ink-wash animation", "Motion capture", "Flash animation"], answer: 1,
          fact: "Ink-wash animation: layers of ink tone combined on camera, so it looks like a moving ink painting. Where Is Mama? (1960)."
        },
        {
          type: "choice", label: "Spot the source",
          prompt: "Havoc in Heaven (1961) took its faces and moves from…",
          media: { image: "media/still_havoc.jpg" }, thumb: "media/still_havoc.jpg",
          options: ["Japanese anime", "Peking opera", "Disney cartoons", "Shadow puppets"], answer: 1,
          fact: "Havoc in Heaven (1961–64): hand-drawn cel animation styled on Peking opera: face paint, stage moves and gongs and drums."
        },
        {
          type: "fake", label: "Spot the fake",
          prompt: "Three are true. Which one is fake?",
          thumb: "media/still_havoc.jpg", time: 25,
          options: [
            "Rotoscoping means tracing filmed actors frame by frame.",
            "Havoc in Heaven took its face paint and moves from Peking opera.",
            "Calabash Brothers was made with 3D computer models.",
            "Ne Zha 2 is the highest-grossing animated film ever."
          ],
          answer: 2,
          fact: "Fake: Calabash Brothers (1986) was paper-cut animation, jointed paper figures moved under a camera, not 3D."
        },
        {
          type: "choice", label: "Behind the scenes",
          prompt: "Black Cat Detective (1984) was cel animation. What is a cel?",
          media: { image: "media/still_blackcat.jpg" }, thumb: "media/still_blackcat.jpg",
          options: ["A clear plastic sheet you paint on", "A tiny camera", "A paper puppet", "A computer file"], answer: 0,
          fact: "Cel: a clear plastic sheet. Each drawing is traced onto a cel, painted from the back, and photographed over a background."
        },
        {
          type: "technique", label: "Name that technique",
          prompt: "How was this made?",
          media: { video: "media/pleasant.mp4", poster: "media/still_pleasant.jpg" }, thumb: "media/still_pleasant.jpg",
          options: ["Ink-wash animation", "Flash animation", "Stop-motion puppets", "Rotoscoping"], answer: 1,
          fact: "Flash animation: digital cut-out puppets moved between key poses, like computer shadow puppets. Pleasant Goat (2005)."
        },
        {
          type: "choice", label: "Mix and match",
          prompt: "Big Fish & Begonia (2016) mixes hand-drawing with…",
          media: { image: "media/still_bigfish.jpg" }, thumb: "media/still_bigfish.jpg",
          options: ["Wooden puppets", "Computer-made water and crowds", "Real actors", "Paper-cut figures"], answer: 1,
          fact: "Hybrid animation: hand-drawn 2D characters with computer-made (CG) water, crowds and effects blended in. Big Fish & Begonia (2016)."
        },
        {
          type: "order", label: "Fix the timeline",
          prompt: "Put them in order, oldest first!",
          thumb: "media/still_pif.jpg", time: 30,
          items: [
            { label: "Princess Iron Fan", year: "1941", image: "media/still_pif.jpg" },
            { label: "Where Is Mama?", year: "1960", image: "media/still_mama.jpg" },
            { label: "Black Cat Detective", year: "1984", image: "media/still_blackcat.jpg" },
            { label: "Pleasant Goat", year: "2005", image: "media/still_pleasant.jpg" },
            { label: "Ne Zha 2", year: "2025", image: "media/still_nezha2.jpg" }
          ],
          shuffle: [2, 4, 0, 3, 1],
          fact: "1941 Princess Iron Fan · 1960 Where Is Mama? · 1984 Black Cat Detective · 2005 Pleasant Goat · 2025 Ne Zha 2."
        },
        {
          type: "technique", label: "Final frame",
          prompt: "How did this Monkey King get his moves?",
          media: { video: "media/wukong.mp4", poster: "media/still_wukong.jpg" }, thumb: "media/still_wukong.jpg",
          options: ["Rotoscoping", "Paper-cut", "Motion capture", "Ink-wash animation"], answer: 2,
          fact: "Motion capture: cameras track markers on a real performer (kung fu actor Yin Kai), and that movement drives the 3D character. Black Myth: Wukong (2024)."
        }
      ]
    },

    /* Reel 2: Japanese animation history (teammate's 10 questions, answers from their key) */
    {
      id: "reel2",
      title: "Japanese Animation",
      subtitle: "From Astro Boy to Oblivion Battery",
      cn: "日本のアニメ",
      color: "#C9A866",
      challenges: [
        { type: "choice", label: "Eras", prompt: "In Japan, eras such as Shōwa, Heisei and Reiwa are named after…",
          media: { image: "media/q_jp1.jpg" }, thumb: "media/q_jp1.jpg",
          options: ["Prime ministers", "Each emperor’s reign", "Decades", "Major wars"], answer: 1,
          fact: "Japanese eras (Shōwa, Heisei, Reiwa) are named after each emperor’s reign." },
        { type: "choice", label: "Astro Boy", prompt: "What is Astro Boy’s deepest wish?",
          media: { image: "media/q_jp2.jpg" }, thumb: "media/q_jp2.jpg",
          options: ["To become the strongest robot", "To be accepted as human", "To rule over all robots", "To return to the circus"], answer: 1,
          fact: "Astro Boy’s deepest wish is to be accepted as human." },
        { type: "choice", label: "Star of the Giants", prompt: "The Japanese word konjō, the spirit behind Star of the Giants, means…",
          media: { image: "media/q_jp3.jpg" }, thumb: "media/q_jp3.jpg",
          options: ["Good luck", "Natural talent", "Grit, never giving up", "Teamwork"], answer: 2,
          fact: "Konjō (根性) means grit: never giving up. It is the spirit of Star of the Giants." },
        { type: "choice", label: "Mobile Suit Gundam", prompt: "What made Mobile Suit Gundam (1979) different from earlier robot shows?",
          thumb: "media/q_jp4.jpg", time: 25,
          options: ["The robot was a superhero", "The enemy had its own reasons, so there was no pure evil", "There were no battles", "It was set in ancient Japan"], answer: 1,
          fact: "Gundam (1979): the enemy had its own reasons, so there was no pure evil." },
        { type: "choice", label: "Akira", prompt: "In Akira, Tetsuo’s body swelling out of control is a symbol of…",
          media: { image: "media/q_jp5.jpg" }, thumb: "media/q_jp5.jpg",
          options: ["The bubble economy’s growth", "The Tokyo Olympics", "Friendship", "Space travel"], answer: 0,
          fact: "In Akira, Tetsuo’s swelling body stands for the bubble economy’s uncontrolled growth." },
        { type: "choice", label: "Evangelion", prompt: "Evangelion premiered in 1995, the same year Japan experienced…",
          thumb: "media/q_jp6.jpg", time: 25,
          options: ["The Tokyo Olympics and a World Expo", "The Kobe earthquake and the Tokyo subway sarin attack", "The oil shock", "9/11"], answer: 1,
          fact: "Evangelion premiered in 1995, the year of the Kobe earthquake and the Tokyo subway sarin attack." },
        { type: "choice", label: "Death Note", prompt: "In Death Note, what is Light Yagami’s weapon?",
          media: { image: "media/q_jp7.jpg" }, thumb: "media/q_jp7.jpg",
          options: ["A sword", "A giant robot", "A name written in a notebook", "Magic powers"], answer: 2,
          fact: "Light Yagami’s weapon in Death Note is a name written in a notebook." },
        { type: "choice", label: "Otaku", prompt: "The word “otaku” originally meant…",
          media: { image: "media/q_jp8.jpg" }, thumb: "media/q_jp8.jpg",
          options: ["“Your home” (a polite “you”)", "“Lonely person”", "“Computer expert”", "“Anime”"], answer: 0,
          fact: "“Otaku” (お宅) originally meant “your home”, a polite way of saying “you”." },
        { type: "choice", label: "Kizuna", prompt: "After the 2011 earthquake and tsunami, the kanji of the year was kizuna. What does it mean?",
          media: { image: "media/q_jp9.jpg" }, thumb: "media/q_jp9.jpg",
          options: ["Fire", "Money", "Bonds between people", "Victory"], answer: 2,
          fact: "Kizuna (絆), the kanji of 2011, means bonds between people." },
        { type: "choice", label: "Oblivion Battery", prompt: "Compared with Hyuma in Star of the Giants, how does Kaname in Oblivion Battery grow?",
          thumb: "media/q_jp10.jpg", time: 25,
          options: ["Through harder and harder training", "By obeying his father", "By losing his memory and the pressure, then learning to play for fun", "By quitting baseball forever"], answer: 2,
          fact: "Kaname grows by losing his memory and the pressure, then learning to play for fun (unlike Hyuma’s grit)." }
      ]
    },

    /* Reel 3: Fantastic Mr. Fox (teammate's 10 questions). Their short-answer and matching questions are
       turned into A–D questions whose right answer is their answer key's wording. */
    {
      id: "reel3",
      title: "Fantastic Mr. Fox",
      subtitle: "Wes Anderson’s stop motion, 2009",
      cn: "了不起的狐狸爸爸",
      color: "#3E7A82",
      challenges: [
        { type: "choice", label: "A handmade choice", prompt: "Which three visible “imperfections” are not mistakes but part of the film’s meaning?",
          thumb: "media/q_fox1.jpg", time: 25,
          options: ["Blurry focus, wobbly sets and faded colours", "Missing frames, sound glitches and dust", "Moving fur, fingerprints and stepped motion", "Visible strings, crooked props and cracked paint"], answer: 2,
          fact: "Moving fur, fingerprints and stepped motion are part of the film’s meaning, not mistakes." },
        { type: "choice", label: "A century of handmade motion", prompt: "Across more than a century, what is the basic rule of stop motion?",
          thumb: "media/q_fox2.jpg", time: 25,
          options: ["Draw every frame on glass and scan it", "Move an object, take one photograph, and repeat", "Build a 3D model on a computer and render it", "Film real actors and paint over the footage"], answer: 1,
          fact: "Stop motion: move an object, take one photograph, and repeat." },
        { type: "choice", label: "From paper to puppet", prompt: "Who wrote the book (and when), and which 2004 Anderson film was “an important bridge”?",
          thumb: "media/q_fox6.jpg", time: 25,
          options: ["Roald Dahl (1970) · The Royal Tenenbaums", "Roald Dahl (1970) · The Life Aquatic", "Beatrix Potter (1902) · The Life Aquatic", "Roald Dahl (1988) · Isle of Dogs"], answer: 1,
          fact: "Roald Dahl wrote the book (1970). The Life Aquatic (2004), with stop-motion sea creatures, was the bridge." },
        { type: "choice", label: "Why stop motion?", prompt: "Many scenes are animated “on twos.” What does that mean?",
          thumb: "media/q_fox1.jpg", time: 25,
          options: ["Two animators work on each puppet at once", "Every shot is filmed with two cameras", "About twelve poses per second, so it feels slightly stepped", "Every scene is photographed twice to remove the fur movement"], answer: 2,
          fact: "“On twos” = about twelve poses per second, so the movement feels slightly stepped." },
        { type: "choice", label: "Build the world", prompt: "Which three things do the orange and brown colours connect?",
          thumb: "media/q_fox1.jpg",
          options: ["The farmers, the cider and the night", "The sky, the river and the trees", "The kitchen, the hats and the cars", "The soil, the fox fur and the autumn light"], answer: 3,
          fact: "Orange and brown connect the soil, the fox fur and the autumn light. Moving the tree, farm and props shows how scale and composition guide the story." },
        { type: "choice", label: "The characters", prompt: "Which match of character and personality is right?",
          thumb: "media/q_fox1.jpg", time: 30,
          options: ["Mr. Fox calm · Mrs. Fox confident · Ash quiet and talented · Kristofferson insecure", "Mr. Fox insecure · Mrs. Fox quiet and talented · Ash confident · Kristofferson calm", "Mr. Fox confident · Mrs. Fox calm · Ash insecure · Kristofferson quiet and talented", "Mr. Fox quiet and talented · Mrs. Fox insecure · Ash calm · Kristofferson confident"], answer: 2,
          fact: "Mr. Fox is confident, Mrs. Fox is calm, Ash is insecure and wants to prove himself, Kristofferson is quiet and talented." },
        { type: "choice", label: "Anderson’s camera", prompt: "Which was NOT mentioned as a feature of Anderson’s live-action films?",
          media: { image: "media/q_fox5.jpg" }, thumb: "media/q_fox5.jpg",
          options: ["Centered frames", "Sideways moves and quick pans", "Dollhouse-like rooms", "Handheld, shaky camera work"], answer: 3,
          fact: "Not handheld camera: Anderson uses centered frames, sideways movement, quick pans and dollhouse-like rooms." },
        { type: "choice", label: "Forty production points", prompt: "What do the forty production points in one simple shot show about animation?",
          thumb: "media/q_fox4.jpg", time: 25,
          options: ["One animator makes every decision alone", "Animation is teamwork: change one detail and the whole frame can change", "The computer decides most of the details", "More points always make a film faster"], answer: 1,
          fact: "Puppet, camera, lighting, props and shadows are connected decisions: animation is teamwork, and one change can change the whole frame." },
        { type: "choice", label: "The human trace", prompt: "Why is the fur so important to the speaker’s argument?",
          thumb: "media/q_fox1.jpg", time: 25,
          options: ["Real fox fur made the puppets look realistic", "The fur hid mistakes in the puppets", "The fur was added later by computer", "Animators touched it between frames, so we see the animator’s hand (the “human trace”)"], answer: 3,
          fact: "Animators brushed the fur between frames and kept the small changes: we can almost see the animator’s hand (the “human trace”)." },
        { type: "choice", label: "Closing", prompt: "According to the closing, why is Fantastic Mr. Fox powerful?",
          thumb: "media/q_fox3.jpg", time: 25,
          options: ["It looks exactly like real life", "It was made entirely by computer", "It does not hide how it was made: we see the labour, touch and imperfection", "It had the biggest budget of its year"], answer: 2,
          fact: "It doesn’t hide how it was made: it lets us see the labour, touch and imperfection behind every frame." }
      ]
    }
  ],

  /* FOLEY BATTLE: one 15-second clip per team (no spoken words). Each team watches its clip once
     with no sound, then performs the sound live while the laptop records, then hears the real sound.
     At the end every take is screened and the class votes. Teams = one per clip. */
  foley: {
    title: "Foley Battle",
    cn: "拟音大战",
    intro: "Foley artists make a film’s sounds by hand: footsteps, punches, splashes, roars. You get one look at your clip with no sound. Then it plays again and you perform every sound, live.",
    clips: [
      { title: "Calabash Brothers", year: "1986", video: "media/foley1_calabash.mp4", poster: "media/foley1_calabash.jpg",
        note: "The Third Brother’s body is hard as copper: the general’s halberd clangs right off him. Paper-cut animation from Shanghai Animation Film Studio." },
      { title: "Big Fish & Begonia", year: "2016", video: "media/foley2_bigfish.mp4", poster: "media/foley2_bigfish.jpg",
        note: "Chun, as a red dolphin, is caught in a fishing net in a storm. A modern feature that mixes hand-drawn and computer animation, with a whole sound-design team behind every splash." },
      { title: "Three Monks", year: "1980", video: "media/foley3_threemonks.mp4", poster: "media/foley3_threemonks.jpg",
        note: "The monks knock their wooden fish to drown each other out. No words at all: traditional instruments play every knock." },
      { title: "Black Cat Detective", year: "1984", video: "media/foley4_blackcat.mp4", poster: "media/foley4_blackcat.jpg",
        note: "Click, clank: the mice are handcuffed and dragged off in chains. Hand-drawn TV action, cut like a cop film." },
      { title: "Pleasant Goat and Big Big Wolf", year: "2005", video: "media/foley5_goat.mp4", poster: "media/foley5_goat.jpg",
        note: "Big Big Wolf sneaks into Goat Village in disguise: cheap, fast Flash animation made for TV." }
    ]
  },

  /* The finale: everyone draws one frame, the camera shoots them in order,
     and the screen plays the class's own animation. */
  finale: {
    title: "Be the studio",
    cn: "我们的动画",
    defaultFrames: 12,
    defaultFps: 6,
    prompts: [
      { id: "leap", figure: "nezha", name: "Nezha leaps", cn: "哪吒",
        help: "Draw Nezha over the grey pose, spear on the long line. Add his face, hair buns, sash and fire wheels." }
    ]
  }
};
