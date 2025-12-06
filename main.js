// SIMPLE GENERATIVE SONG
let isPlaying = false;

// Scale / pool of notes
const scale = ["C4","D4","E4","G4","A4","C5"];

const synth = new Tone.Synth({
  oscillator: { type: "sine" },
  envelope: { attack: 0.05, release: 0.2 }
}).toDestination();

// Random note generator
function playRandomNote() {
  const note = scale[Math.floor(Math.random() * scale.length)];
  const dur = ["8n", "4n", "16n"][Math.floor(Math.random() * 3)];
  synth.triggerAttackRelease(note, dur, Tone.now());
}

// Loop every 0.25–0.75 seconds
const loop = new Tone.Loop(() => playRandomNote(), "8n");
loop.interval = () => (Math.random() * 0.5 + 0.25);

// Button
document.getElementById("startBtn").onclick = async () => {
  if (!isPlaying) {
    await Tone.start();          // required for mobile audio
    Tone.Transport.start();
    loop.start(0);
    isPlaying = true;
    startBtn.innerText = "Stop";
  } else {
    Tone.Transport.stop();
    isPlaying = false;
    startBtn.innerText = "Start";
  }
};