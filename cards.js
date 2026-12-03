const starterCards = [
  {
    "id": "seed-1",
    "front": "Plagal cadence",
    "back": "IV to I, often heard as the “Amen” ending.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-2",
    "front": "Interrupted cadence",
    "back": "V to vi in a major key, or V to VI in minor. The dominant leads somewhere other than the expected tonic.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-3",
    "front": "Tierce de Picardie",
    "back": "A piece in a minor key ends on a major tonic chord, with its third raised.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Baroque"
  },
  {
    "id": "seed-4",
    "front": "Mode / modal",
    "back": "A scale pattern such as Dorian or Mixolydian gives the music its tonal character.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-5",
    "front": "Relative major",
    "back": "The major key sharing a minor key’s signature. A minor’s relative major is C major.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-6",
    "front": "Relative minor",
    "back": "The minor key sharing a major key’s signature. C major’s relative minor is A minor.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-7",
    "front": "Interval",
    "back": "The distance between two pitches. Counting both letter names, C to G is a fifth.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-8",
    "front": "Obbligato",
    "back": "An important independent instrumental line heard alongside the main part, often a solo voice.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-9",
    "front": "Acciaccatura",
    "back": "A very short grace note, written small with a slash through its stem.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-10",
    "front": "Mordent",
    "back": "A quick move from the written note to a neighbouring note and back. A lower mordent moves down.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-11",
    "front": "Dominant 7th",
    "back": "Chord V with a minor seventh above its root, such as G–B–D–F in C major.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-12",
    "front": "Diminished triad",
    "back": "Two stacked minor thirds, such as B–D–F.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-13",
    "front": "Diminished 7th",
    "back": "Three stacked minor thirds, such as B–D–F–A♭.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-14",
    "front": "Added 6th",
    "back": "A triad with a major sixth above its root, such as C–E–G–A.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-15",
    "front": "Harmonic minor scale",
    "back": "A minor scale with a raised seventh degree. In A minor this gives G♯.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-16",
    "front": "Melodic minor scale",
    "back": "In classical usage, raise degrees 6 and 7 going up and use natural minor coming down.",
    "level": "Higher",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-17",
    "front": "3 against 2",
    "back": "Three equally spaced notes sound in the same time as two equally spaced notes.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-18",
    "front": "Time changes",
    "back": "The time signature changes during the music, for example from 3/4 to 4/4.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-19",
    "front": "Irregular time signatures",
    "back": "Metres such as 5/8 or 7/8 often group beats unevenly, for example 2+3 or 2+2+3.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-20",
    "front": "Triplets",
    "back": "Three notes fit into the time normally taken by two notes of the same value.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-21",
    "front": "Augmentation",
    "back": "A musical idea returns with proportionally longer note values.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-22",
    "front": "Diminution",
    "back": "A musical idea returns with proportionally shorter note values.",
    "level": "Higher",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-23",
    "front": "Basso continuo",
    "back": "A Baroque bass line and chordal accompaniment, often played by cello and harpsichord. Figures can indicate the chords.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Baroque"
  },
  {
    "id": "seed-24",
    "front": "Concerto grosso",
    "back": "A small group of soloists plays in contrast with a larger ensemble.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Baroque"
  },
  {
    "id": "seed-25",
    "front": "Ritornello",
    "back": "A recurring passage, often played by the full ensemble between solo sections in a Baroque concerto.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Baroque"
  },
  {
    "id": "seed-26",
    "front": "Passacaglia",
    "back": "A set of variations built over a recurring bass pattern or harmonic scheme.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Baroque"
  },
  {
    "id": "seed-27",
    "front": "Da capo aria",
    "back": "An ABA aria. Da capo sends the performer back to A, which singers often ornament on its return.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Baroque"
  },
  {
    "id": "seed-28",
    "front": "Sonata form",
    "back": "Exposition presents themes, development works with them, and recapitulation brings them back in the tonic area.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Classical"
  },
  {
    "id": "seed-29",
    "front": "Exposition",
    "back": "In sonata form, the opening section presents the main subjects and establishes contrasting key areas.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Classical"
  },
  {
    "id": "seed-30",
    "front": "Subject",
    "back": "A principal theme, such as the first or second subject in sonata form.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Classical"
  },
  {
    "id": "seed-31",
    "front": "Through-composed",
    "back": "The music changes from verse to verse to follow the text.",
    "level": "Higher",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-32",
    "front": "Tremolando",
    "back": "Very rapid repetition of a note, often with quick back-and-forth bow strokes.",
    "level": "Higher",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-33",
    "front": "Harmonics",
    "back": "High, light sounds produced by isolating overtones, for example by lightly touching a string at a node.",
    "level": "Higher",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-34",
    "front": "Ripieno",
    "back": "The larger ensemble in a concerto grosso, heard in contrast to the concertino.",
    "level": "Higher",
    "category": "Timbre & instruments",
    "era": "Baroque"
  },
  {
    "id": "seed-35",
    "front": "Concertino",
    "back": "The small group of soloists in a concerto grosso.",
    "level": "Higher",
    "category": "Timbre & instruments",
    "era": "Baroque"
  },
  {
    "id": "seed-36",
    "front": "Coloratura",
    "back": "Elaborate, agile vocal decoration with runs, trills and leaps.",
    "level": "Higher",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-37",
    "front": "Plainchant",
    "back": "Single-line, usually unaccompanied liturgical singing, often with a flexible pulse.",
    "level": "Higher",
    "category": "Styles",
    "era": "Medieval"
  },
  {
    "id": "seed-38",
    "front": "Oratorio",
    "back": "A large work for soloists, choir and orchestra, often on a sacred story and generally performed without staging.",
    "level": "Higher",
    "category": "Styles",
    "era": "Baroque"
  },
  {
    "id": "seed-39",
    "front": "Mass",
    "back": "A setting of texts from the Christian Mass, such as the Kyrie, Gloria and Agnus Dei.",
    "level": "Higher",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-40",
    "front": "Recitative",
    "back": "Speech-like singing that delivers dialogue or moves the story forward.",
    "level": "Higher",
    "category": "Styles",
    "era": "Baroque"
  },
  {
    "id": "seed-41",
    "front": "Sonata",
    "back": "A work for a solo instrument or small combination, commonly in several movements.",
    "level": "Higher",
    "category": "Styles",
    "era": "Classical"
  },
  {
    "id": "seed-42",
    "front": "Chamber music",
    "back": "Music for a small ensemble, typically with one player per part.",
    "level": "Higher",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-43",
    "front": "String quartet",
    "back": "An ensemble or piece for two violins, viola and cello.",
    "level": "Higher",
    "category": "Styles",
    "era": "Classical"
  },
  {
    "id": "seed-44",
    "front": "Lied",
    "back": "A German art song, commonly for solo voice and piano.",
    "level": "Higher",
    "category": "Styles",
    "era": "Romantic"
  },
  {
    "id": "seed-45",
    "front": "Impressionist",
    "back": "A style associated with composers such as Debussy, often using fluid rhythm, rich tone colour and modes or whole-tone scales.",
    "level": "Higher",
    "category": "Styles",
    "era": "Late 19th & early 20th century"
  },
  {
    "id": "seed-46",
    "front": "Musique concrète",
    "back": "Music made by recording and manipulating sounds, for example by looping, reversing or cutting them.",
    "level": "Higher",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-47",
    "front": "Jazz funk",
    "back": "Jazz harmony or improvisation combined with a syncopated funk groove.",
    "level": "Higher",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-48",
    "front": "Soul music",
    "back": "A style rooted in gospel and rhythm and blues, with expressive lead vocals and a strong groove.",
    "level": "Higher",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-49",
    "front": "Symphony",
    "back": "A large orchestral work, usually in several movements.",
    "level": "National 5",
    "category": "Styles",
    "era": "Classical"
  },
  {
    "id": "seed-50",
    "front": "Gospel",
    "back": "Christian vocal music often featuring expressive singing, call and response and strong rhythmic accompaniment.",
    "level": "National 5",
    "category": "Styles",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-51",
    "front": "Classical period",
    "back": "Music of roughly 1750–1820, often with clear phrases and melody supported by accompaniment.",
    "level": "National 5",
    "category": "Styles",
    "era": "Classical"
  },
  {
    "id": "seed-52",
    "front": "Pibroch",
    "back": "A traditional Highland bagpipe form with a slow theme and increasingly decorated variations.",
    "level": "National 5",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-53",
    "front": "Celtic rock",
    "back": "Rock instrumentation and rhythms combined with Celtic traditional tunes or instruments.",
    "level": "National 5",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-54",
    "front": "Bothy ballad",
    "back": "A traditional Scots song about farm workers and rural life, often sung unaccompanied.",
    "level": "National 5",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-55",
    "front": "Waulking song",
    "back": "A Gaelic work song that coordinates the rhythm of cloth fulling, often using call and response.",
    "level": "National 5",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-56",
    "front": "Gaelic psalm",
    "back": "A Gaelic worship tradition where a leader gives out lines and the congregation responds with overlapping ornamented singing.",
    "level": "National 5",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-57",
    "front": "Aria",
    "back": "A solo vocal piece, often from an opera or oratorio, with a developed melody.",
    "level": "National 5",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-58",
    "front": "Chorus",
    "back": "In opera or oratorio, a piece sung by a choir, or the choir itself.",
    "level": "National 5",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-59",
    "front": "Minimalist",
    "back": "Music often built from short repeated patterns that gradually change or layer.",
    "level": "National 5",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-60",
    "front": "Indian classical music",
    "back": "A raga shapes the melody and a tala shapes the rhythmic cycle. Listen for instruments such as sitar and tabla.",
    "level": "National 5",
    "category": "Styles",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-61",
    "front": "Atonal",
    "back": "Music with no strong home note or tonal centre.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-62",
    "front": "Cluster",
    "back": "A chord made of adjacent or closely spaced pitches.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-63",
    "front": "Chords I, IV, V and VI in major",
    "back": "In C major these are C, F, G and A minor. The sixth-degree triad is minor and is often written vi.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-64",
    "front": "Perfect cadence",
    "back": "V to I, with a strong sense of arrival on the tonic.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-65",
    "front": "Imperfect cadence",
    "back": "A cadence ending on V, often with an unfinished sound.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-66",
    "front": "Inverted pedal",
    "back": "A sustained or repeated high note while harmony changes below it.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-67",
    "front": "Chromatic",
    "back": "Uses semitone movement or notes outside the prevailing diatonic scale.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-68",
    "front": "Whole-tone scale",
    "back": "A six-note scale consisting entirely of whole tones, such as C–D–E–F♯–G♯–A♯.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Late 19th & early 20th century"
  },
  {
    "id": "seed-69",
    "front": "Grace note",
    "back": "A small ornamental note attached to a main note.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-70",
    "front": "Glissando",
    "back": "A slide from one pitch to another.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-71",
    "front": "Modulation",
    "back": "A move from one key to another.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-72",
    "front": "Contrary motion",
    "back": "One part rises while another falls.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-73",
    "front": "Trill",
    "back": "Rapid alternation between a note and the note above it.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-74",
    "front": "Syllabic",
    "back": "A vocal setting with one note per syllable.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-75",
    "front": "Melismatic",
    "back": "A vocal setting with several notes sung to one syllable.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-76",
    "front": "Countermelody",
    "back": "A distinct secondary tune heard alongside the main melody.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-77",
    "front": "Descant",
    "back": "A higher melody sung above the main tune, often in a hymn.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-78",
    "front": "Pitch bend",
    "back": "A continuous shift away from or into a pitch, common on electric guitar and synth.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-79",
    "front": "Tone and semitone",
    "back": "A semitone is the distance between adjacent piano keys. A tone equals two semitones.",
    "level": "National 5",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-80",
    "front": "Rubato",
    "back": "Expressive flexibility of tempo within a phrase.",
    "level": "National 5",
    "category": "Rhythm & tempo",
    "era": "Romantic"
  },
  {
    "id": "seed-81",
    "front": "Ritardando",
    "back": "Gradually slow down.",
    "level": "National 5",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-82",
    "front": "Moderato",
    "back": "At a moderate speed.",
    "level": "National 5",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-83",
    "front": "Cross rhythms",
    "back": "Contrasting rhythmic patterns or groupings sounding together, such as three against two.",
    "level": "National 5",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-84",
    "front": "Compound time signatures",
    "back": "The main beat divides into three. 6/8 has two dotted-crotchet beats, 9/8 has three and 12/8 has four.",
    "level": "National 5",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-85",
    "front": "Strophic",
    "back": "Each verse uses the same music.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-86",
    "front": "Binary form",
    "back": "Two main sections, A then B.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-87",
    "front": "Rondo",
    "back": "A recurring main section alternates with contrasting episodes, for example ABACA.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-88",
    "front": "Episode",
    "back": "A contrasting section between returns of the main theme in rondo form.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-89",
    "front": "Alberti bass",
    "back": "A broken-chord accompaniment using low–high–middle–high.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Classical"
  },
  {
    "id": "seed-90",
    "front": "Walking bass",
    "back": "A moving bass line, often one note per beat, outlining chords and connecting them.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-91",
    "front": "Ground bass",
    "back": "A repeated bass pattern under changing upper parts.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-92",
    "front": "Homophonic",
    "back": "One main melody with accompaniment, or parts moving together in a chordal texture.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-93",
    "front": "Polyphonic",
    "back": "Two or more independent melodic lines sounding together.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-94",
    "front": "Contrapuntal",
    "back": "Independent melodic lines are combined using counterpoint.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-95",
    "front": "Coda",
    "back": "A concluding section that rounds off a piece or movement.",
    "level": "National 5",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-96",
    "front": "Piccolo",
    "back": "A small flute that sounds an octave above the ordinary flute.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-97",
    "front": "Oboe",
    "back": "A double-reed woodwind with a penetrating, focused tone.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-98",
    "front": "Bassoon",
    "back": "A low double-reed woodwind with a long folded tube.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-99",
    "front": "French horn",
    "back": "A coiled brass instrument with a broad bell and mellow tone.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-100",
    "front": "Tuba",
    "back": "A large low brass instrument with a deep, rounded sound.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-101",
    "front": "Viola",
    "back": "A bowed string instrument tuned a fifth below the violin.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-102",
    "front": "Castanets",
    "back": "Pairs of small shells clicked together, often in Spanish dance.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-103",
    "front": "Hi-hat cymbals",
    "back": "Two cymbals on a stand operated by a pedal and often struck with a stick.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-104",
    "front": "Bongo drums",
    "back": "A pair of small hand drums of different pitches, associated with Afro-Cuban music.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-105",
    "front": "Clarsach",
    "back": "A Scottish or Irish small harp.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-106",
    "front": "Bodhrán",
    "back": "An Irish frame drum often played with a double-ended beater.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-107",
    "front": "Sitar",
    "back": "An Indian plucked instrument with a long neck, movable frets and sympathetic strings.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-108",
    "front": "Tabla",
    "back": "A pair of Indian hand drums with contrasting pitches and tone colours.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-109",
    "front": "Arco",
    "back": "Play with the bow.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-110",
    "front": "Pizzicato",
    "back": "Pluck the strings.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-111",
    "front": "Con sordino",
    "back": "Play with a mute.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-112",
    "front": "Flutter-tonguing",
    "back": "Rolling the tongue or using a throat flutter while blowing, creating a rattling effect.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-113",
    "front": "Rolls",
    "back": "Fast repeated percussion strokes that sustain the sound.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-114",
    "front": "Reverb",
    "back": "Reflected sound that lingers after the original sound, naturally or as an effect.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-115",
    "front": "Mezzo-soprano",
    "back": "A voice range between soprano and contralto.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-116",
    "front": "Baritone",
    "back": "A voice range between tenor and bass.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-117",
    "front": "A cappella",
    "back": "Singing with no instrumental accompaniment.",
    "level": "National 5",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-118",
    "front": "Baroque",
    "back": "Music of roughly 1600–1750, often featuring basso continuo, counterpoint and ornamentation.",
    "level": "National 4",
    "category": "Styles",
    "era": "Baroque"
  },
  {
    "id": "seed-119",
    "front": "Ragtime",
    "back": "A strongly syncopated melody over a steady bass-and-chord pattern, often on piano.",
    "level": "National 4",
    "category": "Styles",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-120",
    "front": "Romantic period",
    "back": "Nineteenth-century music often featuring expressive melodies, expanded harmony and wide dynamic contrasts.",
    "level": "National 4",
    "category": "Styles",
    "era": "Romantic"
  },
  {
    "id": "seed-121",
    "front": "Swing",
    "back": "A jazz style associated with big bands and a lilting beat. Pairs of quavers often sound long–short.",
    "level": "National 4",
    "category": "Styles",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-122",
    "front": "Concerto",
    "back": "A work that features a soloist or solo group with an orchestra.",
    "level": "National 4",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-123",
    "front": "Opera",
    "back": "A staged drama told primarily through singing and instrumental music.",
    "level": "National 4",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-124",
    "front": "Scots ballad",
    "back": "A narrative song in the Scots tradition, often with several verses to the same tune.",
    "level": "National 4",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-125",
    "front": "Mouth music",
    "back": "Traditional dance tunes sung with rhythmic syllables. Also called puirt-à-beul in Gaelic.",
    "level": "National 4",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-126",
    "front": "Reggae",
    "back": "A Jamaican style with prominent bass and short offbeat guitar or keyboard chords.",
    "level": "National 4",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-127",
    "front": "African music",
    "back": "In the course’s listening context, listen for layered percussion, interlocking rhythms, and call and response. African traditions are diverse.",
    "level": "National 4",
    "category": "Styles",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-128",
    "front": "Rapping",
    "back": "Rhythmically spoken words delivered over a beat.",
    "level": "National 4",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-129",
    "front": "Major and minor tonality",
    "back": "Keys built around a tonic. Major and minor have different third degrees and scale patterns.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-130",
    "front": "Drone",
    "back": "A sustained or repeated pitch or pitches under the melody, such as bagpipe drones.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-131",
    "front": "Broken chord / arpeggio",
    "back": "Notes of a chord played one after another. An arpeggio often goes up or down through them in order.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-132",
    "front": "Chords I, IV and V in major",
    "back": "The tonic, subdominant and dominant triads. In C major they are C, F and G.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-133",
    "front": "Change of key",
    "back": "The music establishes a different tonal centre.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-134",
    "front": "Pedal",
    "back": "A sustained or repeated note, usually low, while chords change above it.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-135",
    "front": "Scale",
    "back": "Notes ordered by pitch, usually following a particular pattern of intervals.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-136",
    "front": "Pentatonic scale",
    "back": "A five-note scale. One example is C–D–E–G–A.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-137",
    "front": "Octave",
    "back": "The interval between notes with the same letter name eight letter positions apart, such as C to the next C.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-138",
    "front": "Vamp",
    "back": "A short repeated accompaniment, often with a bass note alternating with a chord.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-139",
    "front": "Scat singing",
    "back": "Jazz singing using improvised syllables instead of lyrics.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-140",
    "front": "Ornament",
    "back": "A decorative musical figure, such as a trill or grace note.",
    "level": "National 4",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-141",
    "front": "Syncopation",
    "back": "Accents fall on weak beats or offbeats, disrupting the expected pulse.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-142",
    "front": "Scotch snap",
    "back": "A short accented semiquaver followed by a dotted quaver.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-143",
    "front": "Strathspey",
    "back": "A Scottish dance in four, often with dotted rhythms and Scotch snaps.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-144",
    "front": "Jig",
    "back": "A lively dance commonly in 6/8 with two lilting beats per bar.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-145",
    "front": "Simple time",
    "back": "Each main beat divides into two. In 2/4, 3/4 and 4/4 the beats are crotchets.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-146",
    "front": "Compound time",
    "back": "Each main beat divides into three equal parts, as in 6/8.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-147",
    "front": "Anacrusis",
    "back": "One or more pickup notes before the first full bar.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-148",
    "front": "Andante",
    "back": "At a walking pace.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-149",
    "front": "Accelerando",
    "back": "Gradually speed up.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-150",
    "front": "Rallentando",
    "back": "Gradually slow down.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-151",
    "front": "A tempo",
    "back": "Return to the earlier tempo after a change.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-152",
    "front": "Dotted rhythms",
    "back": "A dot adds half the note’s value, often producing a long–short pattern.",
    "level": "National 4",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-153",
    "front": "Canon",
    "back": "A melody is imitated by another part after a delay, with the imitation continuing through the tune.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-154",
    "front": "Ternary form",
    "back": "Three sections in ABA order. The first section returns after a contrasting middle.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-155",
    "front": "Verse and chorus",
    "back": "Verses commonly change lyrics while a recurring chorus keeps the same words and tune.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-156",
    "front": "Middle 8",
    "back": "A contrasting section in a song, often eight bars, that leads back to familiar material.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-157",
    "front": "Theme and variation",
    "back": "A theme returns several times, with changes such as rhythm, harmony or instrumentation.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-158",
    "front": "Cadenza",
    "back": "A showy solo passage, often near the end of a concerto movement and played without accompaniment.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-159",
    "front": "Imitation",
    "back": "One part copies a musical idea recently heard in another.",
    "level": "National 4",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-160",
    "front": "Brass band",
    "back": "An ensemble of brass instruments and percussion, often featuring cornets, trombones and low brass.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-161",
    "front": "Wind band",
    "back": "An ensemble mainly of woodwind, brass and percussion.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-162",
    "front": "Violin",
    "back": "The highest standard bowed string instrument in the orchestra.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-163",
    "front": "Cello",
    "back": "A low bowed string instrument held upright between the knees.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-164",
    "front": "Double bass",
    "back": "The largest and lowest standard orchestral bowed string instrument.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-165",
    "front": "Harp",
    "back": "An instrument with open strings of different lengths, played by plucking.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-166",
    "front": "Flute",
    "back": "A woodwind sounded by blowing across an opening to produce a clear, airy tone.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-167",
    "front": "Clarinet",
    "back": "A single-reed woodwind with a wide range and contrasting registers.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-168",
    "front": "Saxophone",
    "back": "A single-reed woodwind, usually made of metal, common in jazz and wind bands.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-169",
    "front": "Pan pipes",
    "back": "Tubes of different lengths sounded by blowing across their open ends.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-170",
    "front": "Recorder",
    "back": "A woodwind with a duct that directs air to an edge, giving a clear whistle-like tone.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-171",
    "front": "Trumpet",
    "back": "A high brass instrument with a bright sound and usually three valves.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-172",
    "front": "Trombone",
    "back": "A brass instrument usually using a slide to change pitch.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-173",
    "front": "Timpani",
    "back": "Tunable orchestral kettledrums.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-174",
    "front": "Snare drum",
    "back": "A drum with wires under the lower head that give it a sharp buzzing sound.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-175",
    "front": "Bass drum",
    "back": "A large drum with a deep, low thud.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-176",
    "front": "Cymbals",
    "back": "Metal discs struck together or hit with a stick or mallet.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-177",
    "front": "Triangle",
    "back": "A metal bar bent into a triangle and struck to make a bright ring.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-178",
    "front": "Tambourine",
    "back": "A frame with metal jingles, sometimes with a drumhead, played by shaking or striking.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-179",
    "front": "Guiro",
    "back": "A ridged percussion instrument scraped with a stick.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-180",
    "front": "Xylophone",
    "back": "Tuned wooden bars struck with mallets, with a dry, bright attack.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-181",
    "front": "Glockenspiel",
    "back": "Tuned metal bars struck with mallets, producing a bright ringing sound.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-182",
    "front": "Harpsichord",
    "back": "A keyboard instrument that plucks its strings.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Baroque"
  },
  {
    "id": "seed-183",
    "front": "Bass guitar",
    "back": "A low-pitched guitar, often electric, used for bass lines.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-184",
    "front": "Distortion",
    "back": "An effect that makes a sound rougher or more saturated, often heard on electric guitar.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-185",
    "front": "Muted",
    "back": "The instrument’s sound is softened or altered, often with a physical mute.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-186",
    "front": "Soprano",
    "back": "The highest standard choral voice part.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-187",
    "front": "Alto",
    "back": "The lower upper-voice part in a standard SATB choir.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-188",
    "front": "Tenor",
    "back": "The higher lower-voice part in a standard SATB choir.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-189",
    "front": "Bass voice",
    "back": "The lowest standard choral voice part.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-190",
    "front": "Backing vocals",
    "back": "Singing that supports the lead vocal, often in harmony.",
    "level": "National 4",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-191",
    "front": "Blues",
    "back": "A style often using blue notes, expressive slides and a repeating 12-bar chord pattern.",
    "level": "National 3",
    "category": "Styles",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-192",
    "front": "Jazz",
    "back": "A style often featuring improvisation, syncopation and distinctive rhythmic feel or harmony.",
    "level": "National 3",
    "category": "Styles",
    "era": "Jazz, blues & gospel"
  },
  {
    "id": "seed-193",
    "front": "Rock",
    "back": "Music often led by electric guitars, bass and drums, with a strong backbeat.",
    "level": "National 3",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-194",
    "front": "Pop",
    "back": "Popular song music often built around a catchy hook and verse–chorus form.",
    "level": "National 3",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-195",
    "front": "Rock ’n’ roll",
    "back": "An energetic 1950s style with strong backbeat and roots in rhythm and blues.",
    "level": "National 3",
    "category": "Styles",
    "era": "20th century & later"
  },
  {
    "id": "seed-196",
    "front": "Musical",
    "back": "A stage or film work that tells a story through songs, acting and often dance.",
    "level": "National 3",
    "category": "Styles",
    "era": "Across eras"
  },
  {
    "id": "seed-197",
    "front": "Scottish traditional music",
    "back": "Scotland’s folk traditions include tunes such as reels and strathspeys and instruments such as fiddle, accordion and bagpipes.",
    "level": "National 3",
    "category": "Styles",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-198",
    "front": "Latin American music",
    "back": "A broad set of traditions. In styles such as salsa or samba, listen for dance grooves and layered percussion.",
    "level": "National 3",
    "category": "Styles",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-199",
    "front": "Ascending",
    "back": "Moving from lower pitches to higher pitches.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-200",
    "front": "Descending",
    "back": "Moving from higher pitches to lower pitches.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-201",
    "front": "Stepwise",
    "back": "Moving between neighbouring notes of a scale.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-202",
    "front": "Leap",
    "back": "Moving by more than a step, such as C up to E.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-203",
    "front": "Repetition",
    "back": "A musical idea, rhythm or section occurs again.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-204",
    "front": "Sequence",
    "back": "A melodic pattern repeats starting at a different pitch.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-205",
    "front": "Question and answer",
    "back": "One phrase is followed by a responding phrase, also called call and response.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-206",
    "front": "Improvisation",
    "back": "Making up music as you perform.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-207",
    "front": "Chord",
    "back": "A group of pitches heard as a harmonic unit.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-208",
    "front": "Discord",
    "back": "A combination of sounds that creates tension or dissonance.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-209",
    "front": "Chord change",
    "back": "Moving from one chord to another.",
    "level": "National 3",
    "category": "Melody & harmony",
    "era": "Across eras"
  },
  {
    "id": "seed-210",
    "front": "Accent",
    "back": "Extra emphasis on a note or beat.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-211",
    "front": "Beat / pulse",
    "back": "The regular underlying musical pulse you can tap along to.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-212",
    "front": "2, 3 or 4 beats in the bar",
    "back": "Count recurring main beats from one strongest beat to the next to hear groups of two, three or four.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-213",
    "front": "On the beat / off the beat",
    "back": "On-beat notes land with the pulse. Offbeat notes land between main beats in this listening context.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-214",
    "front": "Slower / faster",
    "back": "A decrease or increase in the speed of the pulse.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-215",
    "front": "Pause",
    "back": "A held interruption or extension, often marked by a fermata.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-216",
    "front": "March",
    "back": "Music with a steady walking pulse, commonly in two or four.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-217",
    "front": "Reel",
    "back": "A fast Scottish or Irish dance tune with a steady two or four feel and flowing notes.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-218",
    "front": "Waltz",
    "back": "A dance with three beats per bar and a strong first beat.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-219",
    "front": "Drum fill",
    "back": "A short drum pattern that breaks up a groove, often before a new phrase.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-220",
    "front": "Adagio",
    "back": "At a slow speed.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-221",
    "front": "Allegro",
    "back": "At a fast or lively speed.",
    "level": "National 3",
    "category": "Rhythm & tempo",
    "era": "Across eras"
  },
  {
    "id": "seed-222",
    "front": "Unison / octave",
    "back": "Performers sing or play the same tune at the same pitch or an octave apart.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-223",
    "front": "Harmony",
    "back": "Different pitches sounding together to support or interact with a tune.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-224",
    "front": "Solo",
    "back": "One performer is featured, with or without accompaniment.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-225",
    "front": "Accompanied / unaccompanied",
    "back": "An accompanied part has musical support. An unaccompanied part is heard without it.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-226",
    "front": "Ostinato / riff",
    "back": "An ostinato is a repeated pattern. A riff is a short, distinctive repeated musical idea, common in popular styles.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-227",
    "front": "Round",
    "back": "Performers sing the same tune, entering at different times, as in “Frère Jacques”.",
    "level": "National 3",
    "category": "Form & texture",
    "era": "Across eras"
  },
  {
    "id": "seed-228",
    "front": "Striking, blowing, bowing, strumming, plucking",
    "back": "Sound can come from a hit, moving air, a bow drawn across a string, brushing several strings, or pulling and releasing a string.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-229",
    "front": "Orchestra",
    "back": "A large ensemble usually combining strings, woodwind, brass and percussion.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-230",
    "front": "Strings",
    "back": "Instruments whose vibrating strings produce sound, such as violin and harp.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-231",
    "front": "Brass",
    "back": "Wind instruments sounded by buzzing the lips into a mouthpiece.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-232",
    "front": "Woodwind",
    "back": "Wind instruments usually sounded by a reed or by air directed across an edge.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-233",
    "front": "Tuned / untuned percussion",
    "back": "Tuned percussion plays definite pitches, like a xylophone. Untuned percussion gives sounds without a definite musical pitch, like a snare drum.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-234",
    "front": "Accordion",
    "back": "A bellows instrument with keys or buttons that control air flowing through reeds.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-235",
    "front": "Fiddle",
    "back": "A violin, especially when played in traditional styles.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-236",
    "front": "Bagpipes",
    "back": "Reed pipes supplied by a bag of air, usually with a melody pipe and drones.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-237",
    "front": "Acoustic guitar",
    "back": "A plucked or strummed guitar whose hollow body amplifies the strings.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-238",
    "front": "Electric guitar",
    "back": "A guitar whose pickups send string vibrations to an amplifier.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-239",
    "front": "Piano",
    "back": "A keyboard instrument whose keys make hammers strike strings.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-240",
    "front": "Organ",
    "back": "A keyboard instrument that sustains sound using pipes or an electronic equivalent.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-241",
    "front": "Drum kit",
    "back": "Drums and cymbals arranged for one player, usually with pedal-operated bass drum and hi-hat.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-242",
    "front": "Steel band",
    "back": "An ensemble of tuned steel pans, associated with Trinidad and Tobago.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Other regional traditions"
  },
  {
    "id": "seed-243",
    "front": "Scottish dance band",
    "back": "An ensemble playing Scottish social dance music, often featuring accordion or fiddle.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Scottish & Gaelic traditions"
  },
  {
    "id": "seed-244",
    "front": "Folk group",
    "back": "A group performing folk music, often with acoustic instruments and voices.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-245",
    "front": "Voice",
    "back": "The human singing sound, which can carry melody, harmony or rhythm.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-246",
    "front": "Choir",
    "back": "A group of singers, often arranged in voice parts.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-247",
    "front": "Staccato / legato",
    "back": "Staccato notes sound short and detached. Legato notes flow smoothly together.",
    "level": "National 3",
    "category": "Timbre & instruments",
    "era": "Across eras"
  },
  {
    "id": "seed-248",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Bass clef range",
    "back": "Read from E just below the bass stave to middle C on the first ledger line above it.",
    "era": "Across eras"
  },
  {
    "id": "seed-249",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Octave transposition to bass clef",
    "back": "Keep each note’s letter name and rhythm and write it one octave lower, using the bass clef.",
    "era": "Across eras"
  },
  {
    "id": "seed-250",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Chords I, IV, V and VI in minor",
    "back": "In A minor these are A minor, D minor, E major when using the raised leading note, and F major.",
    "era": "Across eras"
  },
  {
    "id": "seed-251",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Tonic, subdominant and dominant",
    "back": "Scale degrees 1, 4 and 5. In C major these are C, F, G. In G major they are G, C, D. In F major they are F, B♭, C. In A minor they are A, D, E.",
    "era": "Across eras"
  },
  {
    "id": "seed-252",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Diatonic intervals",
    "back": "Count the letters inclusively. C to D is a second, C to G a fifth, and C to the next C an octave.",
    "era": "Across eras"
  },
  {
    "id": "seed-253",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Note values in compound time",
    "back": "A quaver is one third of a main beat in 6/8, 9/8 and 12/8. A dotted crotchet is one beat and a dotted minim is two.",
    "era": "Across eras"
  },
  {
    "id": "seed-254",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Triplet quavers and crotchets",
    "back": "Three triplet quavers fit in one crotchet. Three triplet crotchets fit in two crotchets.",
    "era": "Across eras"
  },
  {
    "id": "seed-255",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Rests",
    "back": "A rest means silence for the corresponding note value. A whole-bar rest covers the entire bar even when its duration differs from a semibreve.",
    "era": "Across eras"
  },
  {
    "id": "seed-256",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Da capo (D.C.)",
    "back": "Go back to the start of the music.",
    "era": "Across eras"
  },
  {
    "id": "seed-257",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Phrase mark",
    "back": "A curved line indicating a group of notes that form a musical phrase.",
    "era": "Across eras"
  },
  {
    "id": "seed-258",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Accent sign",
    "back": "The greater-than shaped mark over or under a note asks for emphasis.",
    "era": "Across eras"
  },
  {
    "id": "seed-259",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Slur",
    "back": "A curved line over several notes that usually asks for connected playing.",
    "era": "Across eras"
  },
  {
    "id": "seed-260",
    "level": "Higher",
    "category": "Music literacy",
    "front": "Staccato dot",
    "back": "A dot above or below a note asks for a short, detached sound.",
    "era": "Across eras"
  },
  {
    "id": "seed-261",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Accidentals",
    "back": "A sharp raises a note by a semitone, a flat lowers it by a semitone, and a natural cancels the sharp or flat.",
    "era": "Across eras"
  },
  {
    "id": "seed-262",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Key signatures of C, G, F and A minor",
    "back": "C major and A minor have no sharps or flats. G major has F♯. F major has B♭.",
    "era": "Across eras"
  },
  {
    "id": "seed-263",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Triads of C, G, F and A minor",
    "back": "C–E–G, G–B–D, F–A–C, and A–C–E.",
    "era": "Across eras"
  },
  {
    "id": "seed-264",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Dotted crotchet",
    "back": "A crotchet plus a quaver, equal to three quavers.",
    "era": "Across eras"
  },
  {
    "id": "seed-265",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Dotted quaver",
    "back": "A quaver plus a semiquaver, equal to three semiquavers.",
    "era": "Across eras"
  },
  {
    "id": "seed-266",
    "level": "National 5",
    "category": "Music literacy",
    "front": "First and second time bars",
    "back": "Play the first ending before the repeat. On the second pass, skip that ending and play the second.",
    "era": "Across eras"
  },
  {
    "id": "seed-267",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Fortissimo (ff)",
    "back": "Play very loudly.",
    "era": "Across eras"
  },
  {
    "id": "seed-268",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Pianissimo (pp)",
    "back": "Play very quietly.",
    "era": "Across eras"
  },
  {
    "id": "seed-269",
    "level": "National 5",
    "category": "Music literacy",
    "front": "Sforzando (sfz)",
    "back": "Give a note or chord a sudden strong accent.",
    "era": "Across eras"
  },
  {
    "id": "seed-270",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Treble clef range C to A",
    "back": "Middle C sits on the ledger line below the treble stave. High A sits on the first ledger line above it.",
    "era": "Across eras"
  },
  {
    "id": "seed-271",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Quaver",
    "back": "Half a crotchet. Two quavers can be joined by one beam.",
    "era": "Across eras"
  },
  {
    "id": "seed-272",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Semiquaver",
    "back": "A quarter of a crotchet. Four semiquavers can be grouped by two beams.",
    "era": "Across eras"
  },
  {
    "id": "seed-273",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Repeat signs",
    "back": "Repeat the passage marked by repeat barlines. With only an end repeat sign, return to the beginning.",
    "era": "Across eras"
  },
  {
    "id": "seed-274",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Mezzo forte (mf)",
    "back": "Play moderately loudly.",
    "era": "Across eras"
  },
  {
    "id": "seed-275",
    "level": "National 4",
    "category": "Music literacy",
    "front": "Mezzo piano (mp)",
    "back": "Play moderately quietly.",
    "era": "Across eras"
  },
  {
    "id": "seed-276",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Treble clef lines and spaces",
    "back": "From the bottom up the lines are E, G, B, D, F and the spaces are F, A, C, E.",
    "era": "Across eras"
  },
  {
    "id": "seed-277",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Crotchet",
    "back": "In 4/4 this note lasts one beat.",
    "era": "Across eras"
  },
  {
    "id": "seed-278",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Minim",
    "back": "Two crotchets, or two beats in 4/4.",
    "era": "Across eras"
  },
  {
    "id": "seed-279",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Dotted minim",
    "back": "Three crotchets, or three beats in 4/4.",
    "era": "Across eras"
  },
  {
    "id": "seed-280",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Semibreve",
    "back": "Four crotchets, or four beats in 4/4.",
    "era": "Across eras"
  },
  {
    "id": "seed-281",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Barline",
    "back": "A vertical line that divides music into bars.",
    "era": "Across eras"
  },
  {
    "id": "seed-282",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Double barline",
    "back": "Two close vertical lines often marking a section boundary or the end of a piece.",
    "era": "Across eras"
  },
  {
    "id": "seed-283",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Forte (f)",
    "back": "Play loudly.",
    "era": "Across eras"
  },
  {
    "id": "seed-284",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Piano (p)",
    "back": "Play quietly.",
    "era": "Across eras"
  },
  {
    "id": "seed-285",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Crescendo",
    "back": "Gradually get louder.",
    "era": "Across eras"
  },
  {
    "id": "seed-286",
    "level": "National 3",
    "category": "Music literacy",
    "front": "Diminuendo",
    "back": "Gradually get quieter.",
    "era": "Across eras"
  }
];
