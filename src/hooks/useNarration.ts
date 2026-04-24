import { useEffect, useRef, useState } from 'react';

// Returns the best voice for a lang code, or null if none found (no fallback)
function getVoiceForLang(lang: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const langPrefix = lang.split('-')[0]; // e.g. 'ta' from 'ta-IN'

  // 1. Exact BCP-47 match
  const exact = voices.find((v) => v.lang === lang);
  if (exact) return exact;

  // 2. Same language prefix (any region)
  const prefix = voices.find((v) => v.lang.startsWith(langPrefix + '-') || v.lang === langPrefix);
  if (prefix) return prefix;

  return null; // no native voice — caller decides what to do
}

export function useAvailableVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const load = () => setVoices(window.speechSynthesis.getVoices());
    load();
    window.speechSynthesis.onvoiceschanged = load;
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  return voices;
}

/** Returns true if browser has a native voice for the given BCP-47 lang */
export function hasVoiceForLang(lang: string, voices: SpeechSynthesisVoice[]): boolean {
  const prefix = lang.split('-')[0];
  return voices.some((v) => v.lang === lang || v.lang.startsWith(prefix + '-') || v.lang === prefix);
}

export function useNarration(
  text: string,
  isEnabled: boolean,
  speed: number = 1,
  lang: string = 'en-US',
  onEnd?: () => void        // called when utterance finishes naturally
) {
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd; // always current without re-triggering effect

  useEffect(() => {
    if (!isEnabled || !text || typeof window === 'undefined') return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = Math.max(0.7, Math.min(speed * 0.9, 1.4));
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.lang = lang;

    utterance.onend = () => {
      onEndRef.current?.();
    };

    const speak = () => {
      const nativeVoice = getVoiceForLang(lang);
      if (nativeVoice) {
        utterance.voice = nativeVoice;
      } else {
        // Fall back to first English voice so audio still works
        const enVoice = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith('en'));
        if (enVoice) utterance.voice = enVoice;
      }
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      speak();
    } else {
      window.speechSynthesis.onvoiceschanged = speak;
    }

    utteranceRef.current = utterance;

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [text, isEnabled, speed, lang]);

  return { stop: () => window.speechSynthesis.cancel() };
}
