// main.js

// Replace this with your actual drummer animation function
function animateDrumHit(note) {
  // Example: just log for now
  console.log(`Hit ${note.name} at ${note.time.toFixed(2)}s, velocity ${note.velocity}`);
  // TODO: hook your visual drummer animation here
}

const fileInput = document.getElementById('midi-file');
const urlInput = document.getElementById('midi-url');
const loadBtn = document.getElementById('load-midi');
const result = document.getElementById('result');

async function loadMidiFromArrayBuffer(arrayBuffer) {
  const midi = new Midi(arrayBuffer);

  // MIDI channel 10 = 9 zero-indexed
  const drumTracks = midi.tracks.filter(t => t.channel === 9);
  if (!drumTracks.length) {
    result.textContent = 'No drum track found in this MIDI.';
    return;
  }

  result.textContent = `Loaded drum track! ${drumTracks.length} track(s).`;
  
  // Schedule drum hits
  drumTracks.forEach(track => {
    track.notes.forEach(note => {
      setTimeout(() => animateDrumHit(note), note.time * 1000);
    });
  });
}

async function loadMidiFromUrl(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch MIDI');
    const arrayBuffer = await response.arrayBuffer();
    await loadMidiFromArrayBuffer(arrayBuffer);
  } catch (err) {
    console.error(err);
    result.textContent = 'Error loading MIDI from URL.';
  }
}

loadBtn.addEventListener('click', async () => {
  result.textContent = 'Loading MIDI...';

  if (fileInput.files.length) {
    const file = fileInput.files[0];
    const arrayBuffer = await file.arrayBuffer();
    await loadMidiFromArrayBuffer(arrayBuffer);
  } else if (urlInput.value.trim()) {
    await loadMidiFromUrl(urlInput.value.trim());
  } else {
    result.textContent = 'Please upload a MIDI file or paste a URL.';
  }
});
