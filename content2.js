// Lyrics & meaning expansion. Loaded after content.js.
//  full : complete (or fuller) text of PUBLIC-DOMAIN poems, as commonly published, with English.
//         NFAK's performances repeat lines, reorder verses and add girah couplets from other poets,
//         so the sung version differs. These texts were written from the standard published poems;
//         they were not checked against the recordings.
//  walk : stanza-by-stanza meaning in our own words, for songs whose lyrics are still copyrighted.
{
const N = window.NOTES, by = n => N.find(x => x.name === n);
const set = (name, o) => Object.assign(by(name) || {}, o);

/* ───────── full public-domain texts ───────── */
set("Mittar Pyare Nu", { full: [
  ["Mittar pyare nu haal mureedan da kehna", "Tell the beloved Friend how his disciples are faring."],
  ["Tudh bin rog rajaaiyan da odhan, naag nivaasan de rehna", "Without you, warm quilts feel like a sickness, and living in fine houses is like living among snakes."],
  ["Sool surahi, khanjar pyala, bing kasaaiyan da sehna", "The wine-flask is a thorn, the cup a dagger. It's like bearing the butcher's knife."],
  ["Yaarde da saanu satthar changa, bhatth kheriyan da rehna", "The beloved's straw mat is better to me. Life in comfortable towns is a furnace."]
], fullNote: "The complete shabad (Khayal Patshahi 10) by Guru Gobind Singh." });

set("Chhap Tilak", { full: [
  ["Chhap tilak sab chheeni re mose naina milaike", "You took away my mark and my tilak, my whole identity, just by meeting my eyes."],
  ["Prem bhati ka madhva pilaike, matvaari kar leeni re mose naina milaike", "You gave me wine from love's furnace and made me drunk, just by meeting my eyes."],
  ["Gori gori bayyan, hari hari chudiyan, bayyan pakad dhar leeni re mose naina milaike", "My fair arms, my green bangles: you took my arm and held it, just by meeting my eyes."],
  ["Bal bal jaaun main tore rang rajwa, apni si rang leeni re mose naina milaike", "I sacrifice myself to you, my dyer. You've dyed me in your own colour, just by meeting my eyes."],
  ["Khusrau Nijaam ke bal bal jaiye, mohe suhaagan keeni re mose naina milaike", "Khusrau gives himself to Nizam (his master), who made him a bride, just by meeting his eyes."]
], fullNote: "Amir Khusrau's Hindavi poem, as commonly published." });

set("Aaj Rang Hai", { full: [
  ["Aaj rang hai ri maa, rang hai ri", "Today there is colour, O mother, there is colour."],
  ["Mere mehboob ke ghar rang hai ri", "There is colour (celebration) at my beloved's house."],
  ["Mohe pir paayo Nijamuddin Auliya", "I have found my master, Nizamuddin Auliya."],
  ["Des bides mein dhoondh phiri hoon, tora rang man bhaayo ri", "I searched through my land and foreign lands. It's your colour that won my heart."],
  ["Jag ujiyaaro, jagat ujiyaaro, main to aiso rang aur nahin dekhi ri", "The world is radiant, the universe is radiant. I have never seen a colour like this."]
], fullNote: "Amir Khusrau's 'Rang', traditionally the closing song of a Chishti sama." });

set("Man Kunto Maula", { full: [
  ["Man kunto maula, fa haaza Aliyun maula", "Of whomever I am the master, Ali is his master. (The Prophet's words at Ghadir Khumm.)"],
  ["Dara dil dara dil dar-e-daani", "Tarana syllables: sung for their sound and rhythm, not their meaning."],
  ["Hum tum tanana nana, tanana nana ra", "Tarana syllables."],
  ["Yalali yalali yala, ya yala yala", "Tarana syllables."]
], fullNote: "Amir Khusrau's qaul: an Arabic hadith set inside rhythmic syllables he invented." });

set("Nami Danam", { full: [
  ["Nami danam chi manzil bood shab jaye ke man boodam", "I do not know what place it was, the place where I was last night."],
  ["Ba har su raqs-e-bismil bood shab jaye ke man boodam", "All around, the wounded were dancing, there where I was last night."],
  ["Pari paikar nigare, sarw qadde, laala rukhsare", "A fairy-like beloved, tall as a cypress, with tulip cheeks…"],
  ["Sarapa aafat-e-dil bood shab jaye ke man boodam", "…was a calamity for the heart from head to toe, there where I was last night."],
  ["Raqeeban gosh bar awaz, oo dar naz, man tarsan", "The rivals were all ears; the beloved was coy; I was afraid."],
  ["Sukhan guftan che mushkil bood shab jaye ke man boodam", "How hard it was to say a word, there where I was last night."],
  ["Khuda khud mir-e-majlis bood andar la-makan, Khusrau", "God himself was host of the gathering in the placeless realm, O Khusrau…"],
  ["Muhammad sham-e-mehfil bood shab jaye ke man boodam", "…and Muhammad was the candle of the gathering, there where I was last night."]
], fullNote: "Amir Khusrau's Persian ghazal, as commonly published." });

set("Khabram Raseed Imshab", { full: [
  ["Khabaram raseed imshab ke nigar khwahi aamad", "News reached me tonight: my beloved, you will come."],
  ["Sar-e-man fida-e-raahe ke sawar khwahi aamad", "My head is an offering on the road you will ride in on."],
  ["Hama aahuwan-e-sehra sar-e-khud nihaada bar kaf", "All the deer of the desert carry their heads in their hands…"],
  ["Ba umeed aan ke roze ba shikar khwahi aamad", "…hoping that one day you will come hunting."]
], fullNote: "Opening couplets of Amir Khusrau's Persian ghazal." });

set("Na Man Behooda Girde Koocha", { full: [
  ["Na man behooda girde koocha o bazaar migardam", "I do not roam the lanes and bazaars for nothing."],
  ["Mazaq-e-aashiqi daaram, pa-e-deedar migardam", "I have the taste of love; I roam in search of a glimpse of you."],
  ["Khudaya rahm kun bar man, pareshan waar migardam", "O God, have mercy on me: I wander about distraught."],
  ["Khata kaaram, gunahgaram, ba haal-e-zaar migardam", "I have erred, I have sinned; I wander in a wretched state."]
], fullNote: "Persian kalam attributed to Rumi, as commonly sung." });

set("Shikwa / Jawab-e-Shikwa", { full: [
  ["Kyun ziyaan-kaar banun, sood-faramosh rahun", "Why should I accept loss, and forget about gain?"],
  ["Fikr-e-farda na karun, mahv-e-gham-e-dosh rahun", "Why not think of tomorrow, and stay lost in yesterday's grief?"],
  ["Naale bulbul ke sunoon, aur hama-tan gosh rahun", "Should I just listen to the nightingale's cries, all ears?"],
  ["Ham-nawa main bhi koi gul hoon ke khamosh rahun", "Companion, am I some flower, that I should stay silent?"],
  ["Jur'at-amoz miri taab-e-sukhan hai mujh ko", "My power of speech gives me courage…"],
  ["Shikwa Allah se, khakam-ba-dahan, hai mujh ko", "…I have a complaint against God. May dust fill my mouth for saying so!"],
  ["— Jawab-e-Shikwa —", "— The Answer —"],
  ["Dil se jo baat nikalti hai asar rakhti hai", "Words that come from the heart have power."],
  ["Par nahin, taaqat-e-parwaz magar rakhti hai", "They have no wings, yet they can fly."],
  ["Qudsi-ul-asl hai, rif'at pe nazar rakhti hai", "Their origin is holy; they keep their eyes on the heights."],
  ["Khaak se uthti hai, gardoon pe guzar rakhti hai", "They rise from the dust and pass through the heavens."]
], fullNote: "Opening stanzas of Allama Iqbal's Shikwa (1909) and Jawab-e-Shikwa (1913). The full poems run to dozens of stanzas." });

set("Dam Mast Qalandar / Jhoole Laal", { full: [
  ["O laal meri pat rakhio bala jhoole laalan", "O Red One, keep my honour, O swaying Laal."],
  ["Sindhri da, Sehwan da, sakhi Shahbaz Qalandar", "Of Sindh, of Sehwan: the generous Shahbaz Qalandar."],
  ["Dama dam mast Qalandar, Ali dam dam de andar", "Ecstatic with every breath, Qalandar; Ali is in every breath."],
  ["Chaar charagh tere baran hamesha", "Four lamps burn for you always…"],
  ["Panjwan main baalan aayi bala jhoole laalan", "…I have come to light the fifth, O swaying Laal."],
  ["Hind Sindh peera teri naubat vaaje", "O saint, your drums are beaten across Hind and Sindh…"],
  ["Naal vaje ghadiyaal bala jhoole laalan", "…and the gongs ring along with them, O swaying Laal."]
], fullNote: "Traditional dhamaal for Lal Shahbaz Qalandar. Many singers add their own verses." });

set("Mera Piya Ghar Aaya", { full: [
  ["Mera piya ghar aaya, laal ni", "My beloved has come home, O friend."],
  ["Ghadiyali deyo nikaal ni, ajj pi ghar aaya laal ni", "Send the gong-keeper away. Today my beloved has come home."],
  ["Ghadi ghadi ghadiyal bajaave, rain vasal di piya ghataave", "Every hour the gong-keeper strikes, shortening my night of union."],
  ["Mere man di baat je paave, hatthon chaa sutte ghadiyaal ni", "If he understood my heart, he would throw the gong from his hands."]
], fullNote: "Verses from Bulleh Shah's kafi 'Ghadiyali deyo nikaal ni', as commonly published. NFAK combines it with the refrain 'Mera piya ghar aaya'." });

set("Aaj Sik Mitran Di", { full: [
  ["Aaj sik mitran di vadheri ae", "Today the longing for my friend is greater than ever."],
  ["Kyun dilri udaas ghaneri ae", "Why is my little heart so deeply sad?"],
  ["Loon loon vich shauq changeri ae", "Desire burns bright in every pore."],
  ["Aj naina laaiyan kyun jhariyan", "Why have my eyes started this downpour today?"]
], fullNote: "Opening of Bulleh Shah's kafi, as commonly published." });

set("Tere Ishq Nachaiyan", { full: [
  ["Tere ishq nachaiyan kar ke thaiya thaiya", "Your love has made me dance, thaiya thaiya."],
  ["Tere ishq ne dera mere andar keeta", "Your love has set up camp inside me."],
  ["Bhar ke zehar pyala main taan aape peeta", "I filled the cup of poison and drank it myself."],
  ["Jhabde bauhri ve tabeeba, nahin te main mar gaiyaan", "Come quickly, O physician (my master), or I am dead."]
], fullNote: "Verses from Bulleh Shah's kafi, as commonly published." });

set("Saif-ul-Malook", { full: [
  ["Baal chiragh ishq da mera roshan kar de seena", "Light the lamp of love and brighten my chest."],
  ["Dil de deeve di roshnai jaave vich zameena", "Let the light of the heart's lamp spread across the earth."],
  ["Dushman mare te khushi na kariye, sajna vi mar jaana", "Don't rejoice when an enemy dies: friends too must die."],
  ["Deegar te din hoya Muhammad, orak nu dub jaana", "The day has reached late afternoon, Muhammad; in the end it must set."]
], fullNote: "Couplets from Mian Muhammad Bakhsh's Saif-ul-Malook, as commonly published." });

/* ───────── walkthroughs for copyrighted lyrics (our own words) ───────── */
set("Tumhe Dillagi Bhool Jani Paregi", { walk: [
  "Opening: the singer turns to someone who plays with love as if it were a pastime.",
  "He separates two words: dillagi (a passing flirtation) and mohabbat or ishq (love that takes over a life).",
  "He points to the famous lovers of legend, who were ruined, exiled or killed by love, to show what real love demands.",
  "The warning becomes the refrain: once true love touches you, you will have to forget your games forever.",
  "Sufi reading: playing at religion is easy. Real devotion costs you yourself."
]});
set("Mere Rashke Qamar", { walk: [
  "The first glance: the beloved, more beautiful than the moon, looks at him once and it lands like lightning.",
  "A drunkenness with no wine: he is intoxicated just by being near, and his composure is gone.",
  "The heart is lost: he describes his senses slipping and a joy he can't explain.",
  "The final couplet plays on the poet's pen-name, Fana ('annihilation'): losing himself in the beloved is the happiest ending he can imagine."
]});
set("Ye Jo Halka Halka Suroor Hai", { walk: [
  "Refrain: this gentle intoxication I feel is all the work of your glance.",
  "The tavern verses: the cup-bearer's eye teaches him how to drink. In Sufi code, the guide's gaze teaches the disciple how to receive grace.",
  "Remembrance: the beloved's name has become his breath. The live versions stretch this idea for an hour, with girah couplets from other poets.",
  "Ending: he would not trade this state for anything, because it is a gift, not something he earned."
]});
set("Tum Ik Gorakh Dhanda Ho", { walk: [
  "Opening: 'You are a puzzle.' The poet speaks directly to God, honestly and almost argumentatively.",
  "The paradoxes: God is everywhere yet unseen, closer than the jugular vein yet unreachable, merciful yet allowing suffering.",
  "The seeker's confusion: temples, mosques and scholars all claim God, yet none can explain Him.",
  "Resolution: reason can't open this puzzle-ring. Only love and surrender can live inside the mystery."
]});
set("Afreen Afreen", { walk: [
  "Each verse describes one part of the beloved's beauty: the face, the eyes, the hair, the way they move.",
  "The poet keeps reaching for comparisons from nature (moon, flowers, light) and finds them all too small.",
  "Every verse ends in the same helpless praise: 'afreen' (bravo, glory be).",
  "The beauty is so perfect it feels like a direct sign of the Creator."
]});
set("Akhiyan Udeek Diyan", { walk: [
  "Refrain: my eyes keep waiting for you.",
  "She watches the road and jumps at every sound, hoping it is the beloved returning.",
  "Seasons pass, messages don't come, and her friends tease her about her sleepless nights.",
  "The plea: come back before life itself runs out. In Sufi reading, the soul waits for its Lord."
]});
set("Sanson Ki Mala Pe", { walk: [
  "Refrain: on the rosary of my breaths I keep repeating my beloved's name.",
  "The world mocks the lover, but she doesn't care what people say.",
  "Love needs no temple rituals: the beloved lives in her heart.",
  "Total surrender, like Meera's devotion to Krishna: 'I am yours, whatever you make of me.'"
]});
set("Kinna Sohna Tenu Rab Ne Banaya", { walk: [
  "Refrain: how beautifully God has made you!",
  "The lover can't stop looking. Every feature seems carefully crafted.",
  "A plea not to turn away, because the lover's whole world depends on that face.",
  "Praising the creation becomes praise of the Creator."
]});
set("Sochta Hoon Ke Woh Kitne Masoom The", { walk: [
  "The singer remembers how innocent the beloved once seemed.",
  "Then the turn: promises broken, faithfulness gone.",
  "He wonders what changed them, the world or himself.",
  "The memory still hurts, but he can't stop returning to it."
]});
set("Kali Kali Zulfon Ke Phande Na Dalo", { walk: [
  "A playful plea: don't throw the snares of your black curls; I'm already caught.",
  "The beloved's beauty is described as a set of weapons: eyes like arrows, curls like nooses.",
  "The lover pretends to beg for mercy while clearly enjoying being captured.",
  "Sufi reading: the curls are the veils of the world that both hide God and draw us to Him."
]});
set("Tajdar-e-Haram", { walk: [
  "The singer addresses the Prophet as 'Crowned King of the Sanctuary'.",
  "He describes himself as a helpless pilgrim far from Medina, longing to reach the holy city.",
  "Refrain: look upon us with a merciful glance (nigah-e-karam).",
  "He promises to wait at the door, because the Prophet's grace never sends anyone away."
]});
set("Bhar Do Jholi Meri", { walk: [
  "A beggar stands at the Prophet's door holding out his empty bag.",
  "He lists his troubles and his helplessness.",
  "He is certain no one has ever been turned away from this door.",
  "Refrain: fill my bag; I won't go back empty-handed."
]});
set("Nit Khair Manga", { walk: [
  "Refrain: every day I pray for your well-being.",
  "The lover asks nothing for himself, only that the beloved stays safe and happy.",
  "Even separation is accepted if it is good for the beloved.",
  "A picture of selfless love, the Sufi ideal of loving without asking anything in return."
]});
set("Saanu Ik Pal Chain Na Aave", { walk: [
  "Refrain: without you I can't rest even for a moment.",
  "Days and nights pass in restlessness; nothing else interests her.",
  "She begs the beloved to come back or send word.",
  "Classic hijr (separation) poetry, which Sufis read as the soul's homesickness for God."
]});
set("Mast Nazron Se Allah Bachaye", { walk: [
  "A mock prayer: God save me from intoxicating eyes and beautiful faces.",
  "He lists the ways beauty has ruined poets, saints and kings.",
  "The irony grows: he says he's praying for protection, but he keeps looking.",
  "Ending: maybe being 'ruined' by beauty is the whole point."
]});
set("Saqi / Maikhana songs", { walk: [
  "The tavern songs follow a pattern: the thirsty lover, the generous cup-bearer, and the disapproving preacher outside.",
  "The wine is divine love, the cup-bearer is the spiritual guide, and the tavern is the Sufi gathering.",
  "The preacher (zahid or sheikh) is mocked for knowing the rules but never tasting the wine."
]});

/* ───────── new notes for popular recordings ───────── */
const add = o => N.unshift(Object.assign({ pd: false, words: [] }, o));
add({ m: /kamli\s*wale/i, name: "Kamli Wale Muhammad", poet: "Naat (devotional poem; lyricist varies by version)", form: "Naat",
  theme: "O Muhammad of the blanket, I give myself to you.",
  meaning: "'Kamli wale' (the one with the blanket) is an affectionate name for the Prophet, from the story of him wrapped in a cloak when the first revelation came. The poem is pure devotion: the singer offers himself in sacrifice ('sadke') to him.",
  walk: ["Refrain: O Muhammad of the blanket, I sacrifice myself to you.", "Verses praise his mercy to the poor and the sinner.", "The singer asks for one glance of grace and a place at his door."], words: ["naat","karam","rehmat"] });
add({ m: /lajpal/i, name: "Lajpal Nabi Mere", poet: "Punjabi naat", form: "Naat",
  theme: "My Prophet, the protector of my honour.",
  meaning: "'Lajpal' means the one who protects your honour (laaj). The singer admits his faults and trusts the Prophet to cover them.", words: ["naat","pat","karam"] });
add({ m: /sare\s*nabi(an|yan)\s*da/i, name: "Sare Nabian Da Nabi", poet: "Punjabi naat", form: "Naat",
  theme: "The Prophet of all the prophets.",
  meaning: "A celebratory Punjabi naat. Muhammad is the last and greatest of the prophets, and his mercy reaches everyone.", words: ["naat","rehmat"] });
add({ m: /othe\s*amlan/i, name: "Othe Amlan De Honay Ne Navede", poet: "Punjabi Sufi kalam", form: "Kalam",
  theme: "There (on Judgement Day) it is your deeds that will be weighed.",
  meaning: "A sharp Sufi rebuke to pride. In God's court nobody will ask your caste, family or status. Only what you did will count, so stop boasting and start living rightly.",
  walk: ["Refrain: over there, only deeds will be judged.", "No one will ask your caste or lineage.", "Wealth, titles and fine clothes stay behind.", "So be humble now and treat people well."], words: ["insaan","haq"] });
add({ m: /dukh\s*raj/i, name: "Dukh Raj Raj Data Nu Sunaye", poet: "Punjabi manqabat for Data Ganj Bakhsh", form: "Manqabat",
  theme: "Pour out all your sorrows to Data Sahib.",
  meaning: "Data Ganj Bakhsh (Ali Hujwiri, 11th century) is the patron saint of Lahore. The song invites the troubled to tell all their sorrows at his shrine, because no one leaves Data's door empty-handed. NFAK sang it live at Data Darbar.", words: ["darbar","dua","dard"] });
add({ m: /har\s*zamana\s*mere\s*hussain/i, name: "Har Zamana Mere Hussain Ka Hai", poet: "Qasida / manqabat", form: "Manqabat",
  theme: "Every age belongs to my Hussain.",
  meaning: "Imam Hussain, the Prophet's grandson, was martyred at Karbala (680 CE) for refusing to give allegiance to a tyrant. The poem says his stand for truth makes him relevant in every era.", words: ["haq","manqabat"] });
add({ m: /charkh(ay|e)\s*de\s*har/i, name: "Charkhay De Har Har Gehray", poet: "Punjabi kalam", form: "Punjabi geet",
  theme: "With every turn of the spinning wheel, I remember you.",
  meaning: "The spinning wheel (charkha) is a classic Punjabi Sufi image. A girl spins thread for her dowry, and each turn of the wheel is a breath of remembrance, like the beads of a rosary. Life itself is the thread running out.", words: ["yaad","zikr"] });
add({ m: /hanju\s*akhiyan/i, name: "Hanju Akhiyan De Wehre Vich", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "Tears dance the dhamaal in the courtyard of my eyes.",
  meaning: "A striking image: the eyes are a courtyard, and the tears whirl in it like dervishes dancing the ecstatic dhamaal. Grief and devotion become the same motion.", words: ["akhiyan","dhamaal","hijr"] });
add({ m: /main\s*rowan\s*tenu/i, name: "Main Rowan Tenu Yaad Karke", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "I weep, remembering you.", meaning: "A song of separation. Every memory of the beloved brings tears, and the nights are long.", words: ["yaad","hijr"] });
add({ m: /kahan\s*ka\s*irada/i, name: "Hai Kahan Ka Irada Sanam", poet: "Urdu ghazal-qawwali", form: "Ghazal-qawwali",
  theme: "Where are you planning to go, my beloved?",
  meaning: "The lover sees the beloved getting ready to leave and pleads with them to stay, because his whole world goes with them.", words: ["sanam","hijr"] });
add({ m: /na\s*chedo\s*hume|na\s*chhedo/i, name: "Na Chedo Hume Hum Sataye Hue Hain", poet: "Urdu ghazal-qawwali", form: "Ghazal-qawwali",
  theme: "Don't tease me, I've been tormented enough.",
  meaning: "A wounded lover asks the world, and the beloved, to leave him alone. He has suffered enough for love already.", words: ["dard","gham"] });
add({ m: /wo\s*bhi\s*apne?\s*na/i, name: "Wo Bhi Apne Na Huay", poet: "Urdu ghazal", form: "Ghazal",
  theme: "They never became mine, and I lost my heart too.",
  meaning: "A double loss: the beloved never returned the love, and the lover's heart is gone anyway. Bitter, resigned and very human.", words: ["dil","bewafa"] });
add({ m: /dard\s*rukta/i, name: "Dard Rukta Nahin Ek Pal Bhi", poet: "Urdu ghazal", form: "Ghazal",
  theme: "The pain doesn't stop, not for a single moment.", meaning: "A long lament of separation. The singer describes heartache as a constant companion.", words: ["dard","pal","hijr"] });
add({ m: /dil\s*pe\s*zakh?a?m/i, name: "Dil Pe Zakham Khate Hain", poet: "Urdu ghazal", form: "Ghazal",
  theme: "We take wounds on the heart, and still smile.", meaning: "Dignity in heartbreak: the lover hides the wounds and keeps a smiling face for the world.", words: ["dil","dard"] });
add({ m: /ve\s*perd?esia|pardesia/i, name: "Ve Perdesia", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "O you who went to a foreign land…",
  meaning: "A song for the one who migrated abroad. It hit home for the Pakistani diaspora in Britain who packed NFAK's concerts.", words: ["yaad","hijr"] });
add({ m: /ya+dan\s*teri?y?an|menu\s*ya+dan/i, name: "Menu Yadan Terian Aondiyan", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "Your memories keep coming to me.", meaning: "Memories arrive uninvited at every hour, and the lover can't escape them.", words: ["yaad"] });
add({ m: /yaa?dan\s*vich(h)?re/i, name: "Yaadan Vichhre Sajan Diyan", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "Memories of the beloved who has gone away.", meaning: "From the 'Love Songs' album. The lover lists the moments that bring back the absent beloved: the moon, the rain, a familiar road.", words: ["yaad","sajan","hijr"] });
add({ m: /aik\s*muddat|ek\s*muddat/i, name: "Aik Muddat Hui", poet: "Urdu ghazal", form: "Ghazal",
  theme: "It has been ages since I last saw you.", meaning: "Time has passed but longing hasn't faded. The lover counts the years without the beloved's face.", words: ["yaad","hijr"] });
add({ m: /rabba\s*lakh/i, name: "Rabba Lakh Lakh Shukar", poet: "Punjabi kalam", form: "Kalam",
  theme: "A hundred thousand thanks to you, O Lord.", meaning: "A song of gratitude. Whatever God gives, joy or sorrow, the devotee answers with thanks.", words: ["rab","dua"] });
add({ m: /barson\s*ke\s*intez/i, name: "Barson Ke Intezar Ka Anjaam", poet: "Urdu ghazal", form: "Ghazal",
  theme: "The end of years of waiting has been written.", meaning: "After years of waiting, the beloved's answer has come, and it is a goodbye.", words: ["yaad","bewafa"] });
add({ m: /astaa?n\s*hai\s*ye/i, name: "Astaan Hai Ye Kis Shah-e-Zeeshan Ka", poet: "Peer Naseeruddin Naseer", form: "Manqabat",
  theme: "Whose glorious king's threshold is this?", meaning: "The poet stands at a saint's shrine and wonders at its majesty. Angels and kings bow at this doorway. (Lyrics are copyrighted.)", words: ["dargah","shah"] });
add({ m: /shaan[\s-]*e[\s-]*karam/i, name: "Is Shaan-e-Karam Ka Kya Kehna", poet: "Qawwali (also in the film Kachche Dhaage)", form: "Qawwali",
  theme: "What can one say of such grace?", meaning: "Praise of God's generosity, which gives without being asked and forgives without being earned.", words: ["karam","rehmat"] });
add({ m: /tere\s*bin\s*nahin?\s*lagda/i, name: "Tere Bin Nahin Lagda Dil Mera", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "My heart can't settle without you.", meaning: "Simple, direct longing: nothing feels right in the beloved's absence. It is often confused with Rahat's later version.", words: ["dil","hijr"] });
add({ m: /kise\s*da\s*yaar/i, name: "Kise Da Yaar Na Vichre", poet: "Punjabi geet", form: "Punjabi geet",
  theme: "May no one ever be separated from their beloved.", meaning: "Having suffered separation, the singer prays that nobody else has to feel it. Grief turns into compassion.", words: ["yaar","hijr","dua"] });
add({ m: /piya\s*re\s*piya\s*re/i, name: "Piya Re Piya Re", poet: "Hindi-Urdu geet", form: "Geet",
  theme: "O beloved, O beloved…", meaning: "A refrain-driven love song calling out to the beloved, with NFAK's sargam answering each call.", words: ["piya"] });
add({ m: /gham\s*hai\s*ya\s*khushi/i, name: "Gham Hai Ya Khushi Hai Tu", poet: "Urdu ghazal", form: "Ghazal",
  theme: "Are you my sorrow or my joy?", meaning: "The beloved is both the cause of the pain and the only cure, and the lover can no longer tell which.", words: ["gham","dil"] });
add({ m: /husn\s*walo|husan\s*walo/i, name: "Husn Walon Se Allah Bachaye", poet: "Urdu ghazal-qawwali", form: "Ghazal-qawwali",
  theme: "God save us from beautiful people!", meaning: "A tongue-in-cheek prayer in the same spirit as 'Mast Nazron Se'. Beauty is dangerous, and the singer can't stay away.", words: ["husn","nazar"] });
}
