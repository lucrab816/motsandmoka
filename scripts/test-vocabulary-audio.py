"""Regression checks for stable word-card voice and non-overlapping feedback."""
import runpy
from pathlib import Path

runner = runpy.run_path(str(Path(__file__).with_name("check-learning-engine.py")))["run"]
print(runner("""
const local = {voiceURI:"local-fr",lang:"fr-FR",localService:true};
const remote = {voiceURI:"remote-fr",lang:"fr-FR",localService:false};
const italian = {voiceURI:"local-it",lang:"it-IT",localService:true};
let voices = [remote, local, italian];
const speeches = [], events = [];
window.speechSynthesis.getVoices = () => voices;
window.speechSynthesis.speak = speech => { events.push("speech"); speeches.push(speech); speech.onstart(); };
window.speechSynthesis.cancel = () => speeches.at(-1)?.onerror({error:"canceled"});
window.AudioContext = class {
  currentTime = 0;
  destination = {};
  createGain() {
    return {gain:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){},
      disconnect(){events.push("tone-stop");}};
  }
  createOscillator() {
    return {frequency:{setValueAtTime(){},exponentialRampToValueAtTime(){}},connect(gain){return gain;},
      start(){events.push("tone-start");},stop(){}};
  }
};
let played = 0, failed = 0;
const callbacks = { onPlayed: () => played++, onFailure: () => failed++ };
const button = el();
playResultTone(true);
speakText("bonjour", "fr", button, .9, callbacks);
check(events.join() === "tone-start,tone-start,tone-stop,tone-stop,speech", "speech replaces active sound effect");
voices.reverse();
speakText("merci", "fr", button, .9, callbacks);
check(speeches.every(speech => speech.voice === local && speech.volume === 1), "same voice under changed order");
speeches[0].onend();
speeches[1].onend();
check(played === 1 && failed === 0, "stale cancellation cannot trigger learning callbacks");
speakText("buongiorno", "it", button, .9, callbacks);
check(speeches[2].voice === italian, "other language has independently selected voice");
speeches[2].onerror({error:"voice-unavailable"});
check(failed === 1, "genuine synthesis error reported");
voices = [];
speakText("hallo", "de", button, .9, callbacks);
check(!speeches[3].voice && speeches[3].lang === "de-DE", "browser default fallback preserved");
speeches[3].onend();
check(played === 2, "fallback still completes");
print("PASS: stable voice, cancelled tone, scoped fallback, guarded completion");
"""))
