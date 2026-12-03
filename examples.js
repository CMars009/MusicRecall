const recordedStarterAudio = true;
const examples = Object.create(null);
function line(pitches, step = 0.34, start = 0, gate = 0.88, volume = 0.11) {
  return pitches.flatMap((pitchesAtBeat, index) =>
    pitchesAtBeat == null ? [] : [].concat(pitchesAtBeat).map(pitch =>
      ({ pitch, at: start + index * step, length: step * gate, volume })));
}
function rhythm(pitch, times, lengths, volumes) {
  return times.map((at, index) => ({
    pitch, at, length: lengths[index] || 0.12, volume: volumes?.[index] ?? 0.11
  }));
}
function sample(names, notes) {
  for (const name of names.split("|")) examples[name] = notes;
}
const tonic = [60, 64, 67], subdominant = [53, 57, 60], dominant = [55, 59, 62], submediant = [57, 60, 64];
sample("Plagal cadence", line([subdominant, tonic], 0.75));
sample("Perfect cadence", line([dominant, tonic], 0.75));
sample("Imperfect cadence", line([tonic, subdominant, dominant], 0.65));
sample("Interrupted cadence", line([tonic, dominant, submediant], 0.65));
sample("Tierce de Picardie", line([[57,60,64],[52,56,59],[57,61,64]], 0.7));
sample("Dominant 7th", line([[55,59,62,65], tonic], 0.8));
sample("Diminished triad", [...line([59,62,65]), ...line([[59,62,65]], 0.8, 1.1)]);
sample("Diminished 7th", [...line([59,62,65,68]), ...line([[59,62,65,68]], 0.8, 1.45)]);
sample("Added 6th", line([tonic, [60,64,67,69]], 0.8));
sample("Chord|Harmony", line([tonic, subdominant, dominant], 0.7));
sample("Discord|Cluster", line([tonic, [60,61,62,63]], 0.8));
sample("Chord change|Chords I, IV and V in major", line([tonic, subdominant, dominant, tonic], 0.64));
sample("Chords I, IV, V and VI in major|Triads of C, G, F and A minor", line([tonic, subdominant, dominant, submediant], 0.64));
sample("Chords I, IV, V and VI in minor", line([[57,60,64],[62,65,69],[64,68,71],[65,69,72]], 0.64));
sample("Ascending|Stepwise|Scale", line([60,62,64,65,67,69,71,72]));
sample("Descending", line([72,71,69,67,65,64,62,60]));
sample("Leap", line([60,67,62,69,64,72]));
sample("Interval|Diatonic intervals", line([60,67,null,[60,67]], 0.42));
sample("Octave|Unison / octave", line([60,72,null,[60,72]], 0.42));
sample("Sequence", line([60,62,64,62,64,66,64,66,68]));
sample("Repetition", line([60,62,67,null,60,62,67]));
sample("Question and answer", line([60,64,67,71,null,71,67,62,60]));
sample("Broken chord / arpeggio", line([60,64,67,72,67,64,60]));
sample("Pentatonic scale", line([60,62,64,67,69,72]));
sample("Whole-tone scale", line([60,62,64,66,68,70,72]));
sample("Chromatic|Accidentals", line([60,61,62,63,64,65,66,67]));
sample("Tone and semitone", line([60,61,null,60,62], 0.48));
sample("Mode / modal", line([62,64,65,67,69,71,72,74]));
sample("Harmonic minor scale", line([57,59,60,62,64,65,68,69]));
sample("Melodic minor scale", line([57,59,60,62,64,66,68,69,67,65,64,62,60,59,57]));
sample("Relative major|Relative minor", line([57,59,60,62,64,65,67,69,null,60,62,64,65,67,69,71,72], 0.25));
sample("Major and minor tonality", line([60,64,67,72,null,60,63,67,72]));
sample("Change of key|Modulation", line([tonic,subdominant,dominant,tonic,[57,60,64],[50,54,57],dominant], 0.55));
sample("Atonal", line([60,66,63,69,62,68,65,71,67,61,70,64], 0.29));
sample("Contrary motion", line([[60,72],[62,71],[64,69],[65,67]], 0.48));
sample("Drone|Pedal", [...line([60,62,65,64,62,67,60]), ...rhythm(48,[0],[2.42],[0.06])]);
sample("Inverted pedal", [...line([tonic, subdominant, dominant, tonic], 0.58), ...rhythm(79,[0],[2.32],[0.06])]);
sample("Vamp", line([48,tonic,55,tonic,48,tonic,55,tonic], 0.3));
sample("Grace note|Acciaccatura|Ornament", [...rhythm(62,[0],[0.07]), ...rhythm(60,[0.07],[0.65])]);
sample("Mordent", [...line([64,62,64],0.09), ...rhythm(64,[0.27],[0.42])]);
sample("Trill", line([64,65,64,65,64,65,64,65,64], 0.09));
sample("Alberti bass", line([48,55,52,55,48,55,52,55,43,50,47,50], 0.23));
sample("Walking bass", line([48,52,55,57,58,57,55,53,52,50,47,48], 0.34));
sample("Ground bass|Passacaglia", [...line([48,46,44,43,48,46,44,43],0.52), ...line([72,67,70,67,68,65,67,71,72,76,74,75,72,68,67,71],0.26,0,0.88,0.065)]);
sample("Canon|Round|Imitation", [...line([60,62,64,60,60,62,64,60,64,65,67,67],0.32), ...line([60,62,64,60,60,62,64,60],0.32,1.28,0.88,0.065)]);
sample("Polyphonic|Contrapuntal|Countermelody|Descant|Obbligato", [...line([72,74,76,77,76,74,72,72],0.36), ...line([60,67,65,64,62,65,60,60],0.48,0,0.88,0.075)]);
sample("Homophonic|Accompanied / unaccompanied", [...line([72,74,76,79,77,74,72,72],0.36), ...line([tonic,subdominant,dominant,tonic],0.72,0,0.88,0.042)]);
sample("Solo", line([72,74,76,79,77,74,72],0.36));
sample("Ostinato / riff|Minimalist", [...line([48,55,53,55,48,55,53,55,48,55,53,55],0.28), ...line([72,null,75,77,75,72],0.56,0,0.85,0.065)]);
sample("Augmentation|Diminution", [...line([60,62,67,64],0.2), ...line([60,62,67,64],0.4,1.1), ...line([60,62,67,64],0.12,3)]);
sample("3 against 2|Cross rhythms", [...rhythm(55,[0,0.6,1.2,1.8,2.4,3,3.6],[.11]), ...rhythm(77,[0,.4,.8,1.2,1.6,2,2.4,2.8,3.2,3.6],[.08])]);
sample("Triplets|Triplet quavers and crotchets", rhythm(65,[0,.45,.9,1.2,1.5,1.8,2.25,2.7,3,3.3],[.12]));
sample("Scotch snap", rhythm(70,[0,.15,.6,.75,1.2,1.35,1.8],[.1,.39,.1,.39,.1,.39,.15],[.15,.08,.15,.08,.15,.08,.15]));
sample("Dotted rhythms", rhythm(65,[0,.45,.6,1.05,1.2,1.65,1.8],[.34,.1,.34,.1,.34,.1,.15]));
sample("Compound time|Compound time signatures|Jig", [...line([72,74,76,77,76,74,72,74,76,77,76,74],.19), ...rhythm(48,[0,.57,1.14,1.71],[.15])]);
sample("Waltz", line([48,tonic,tonic,43,dominant,dominant,48,tonic,tonic],.3));
sample("March|Simple time|Beat / pulse", line([48,67,48,67,48,67,48,67],.33));
sample("Reel", line([67,69,71,72,74,71,72,69,67,69,71,74,72,71,69,67],.14));
sample("Irregular time signatures", rhythm(65,[0,.24,.48,.72,.96,1.2,1.44,1.68,1.92,2.16,2.4],[.12],[.2,.06,.17,.06,.06,.2,.06,.17,.06,.06,.2]));
sample("Anacrusis", [...line([67,69,71,72,76,72],0.27), ...rhythm(48,[.81],[.68],[.11])]);
sample("Accelerando|Slower / faster", rhythm(65,[0,.6,1.14,1.63,2.06,2.43,2.75,3],[.1]));
sample("Rallentando|Ritardando|A tempo", rhythm(65,[0,.23,.49,.80,1.19,1.67,2.26,2.6,2.94,3.28],[.1]));
sample("Adagio", line([60,64,67,72],.8));
sample("Andante", line([60,64,67,72],.6));
sample("Moderato", line([60,64,67,72],.5));
sample("Allegro", line([60,64,67,72],.36));
sample("Rubato", rhythm(65,[0,.39,.71,1,1.34,1.87,2.5,2.92],[.2]));
sample("Syncopation|On the beat / off the beat", [...rhythm(48,[0,.5,1,1.5,2,2.5,3],[.12]), ...rhythm(72,[.25,.75,1.25,1.75,2.25,2.75],[.22])]);
sample("Accent|Accent sign|Sforzando (sfz)", rhythm(65,[0,.4,.8,1.2,1.6,2],[.22,.22,.22,.22,.22,.22],[.065,.065,.19,.065,.065,.19]));
sample("Pause", rhythm(65,[0,.4,.8,2.15],[.3,.3,1.24,.45]));
sample("Staccato / legato|Staccato dot|Slur", [...line([60,62,64,67],.28,0,.31), ...line([60,62,64,67],.28,1.4,1)]);
sample("Tremolando|Rolls", line(Array(22).fill(67),.075,0,.83,.09));
sample("Crescendo", rhythm(65,[0,.35,.7,1.05,1.4,1.75,2.1],[.27,.27,.27,.27,.27,.27,.27],[.025,.045,.07,.10,.14,.18,.23]));
sample("Diminuendo", rhythm(65,[0,.35,.7,1.05,1.4,1.75,2.1],[.27,.27,.27,.27,.27,.27,.27],[.23,.18,.14,.10,.07,.045,.025]));
sample("Crotchet", rhythm(65,[0,.5,1,1.5],[.47,.47,.47,.47]));
sample("Minim", rhythm(65,[0,1,2],[.97,.97,.97]));
sample("Dotted minim", rhythm(65,[0,1.5],[1.45,1.45]));
sample("Semibreve", rhythm(65,[0,2],[1.95,1.95]));
sample("Quaver", rhythm(65,[0,.25,.5,.75],[.22,.22,.22,.22]));
sample("Semiquaver", rhythm(65,[0,.125,.25,.375,.5,.625,.75,.875],[.09]));
sample("Dotted crotchet", rhythm(65,[0,.75,1.5],[.71,.71,.71]));
sample("Dotted quaver", rhythm(65,[0,.375,.75],[.34,.34,.34]));
sample("Rests", line([60,null,60,null,60,60,null,60],.42));
