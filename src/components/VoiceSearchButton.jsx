import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square } from 'lucide-react';

// Browser Web Speech API integration (frontend-only per PDF 1 v2.0).
// Always feeds an editable transcript back so the user can correct before searching.
export default function VoiceSearchButton({ onTranscript, onListeningChange, className = '' }) {
  const SpeechRecognition =
    typeof window !== 'undefined'
      ? window.SpeechRecognition || window.webkitSpeechRecognition
      : null;

  const [listening, setListening] = useState(false);
  const [unsupported, setUnsupported] = useState(!SpeechRecognition);
  const recognitionRef = useRef(null);

  useEffect(() => {
    setUnsupported(!SpeechRecognition);
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
    };
  }, [SpeechRecognition]);

  const toggleListening = () => {
    if (!SpeechRecognition) {
      onTranscript?.('', 'Voice search is not supported in this browser. Please type your search instead.');
      return;
    }

    if (listening && recognitionRef.current) {
      recognitionRef.current.stop();
      setListening(false);
      onListeningChange?.(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
      onListeningChange?.(true);
    };

    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i += 1) {
        transcript += event.results[i][0].transcript;
      }
      onTranscript?.(transcript.trim(), null);
    };

    recognition.onerror = (event) => {
      setListening(false);
      onListeningChange?.(false);
      const msg =
        event.error === 'not-allowed'
          ? 'Microphone access was denied. Please enable permission or type your search.'
          : 'Could not capture audio. Try again or type your destination.';
      onTranscript?.('', msg);
    };

    recognition.onend = () => {
      setListening(false);
      onListeningChange?.(false);
    };

    try {
      recognition.start();
    } catch {
      setListening(false);
      onListeningChange?.(false);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleListening}
      title={
        unsupported
          ? 'Voice search unavailable — use text search'
          : listening
            ? 'Stop listening'
            : 'Search by voice'
      }
      aria-label={listening ? 'Stop voice search' : 'Start voice search'}
      className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition cursor-pointer ${
        listening
          ? 'bg-[#C25E2E] text-white shadow-md'
          : unsupported
            ? 'bg-[#EAE4D9] text-[#8C8A82]'
            : 'bg-[#F3EFE6] text-[#17211E] hover:bg-[#E6DFD1]'
      } ${className}`}
    >
      {listening && (
        <span className="absolute inset-0 rounded-full bg-[#C25E2E]/40 animate-ping" />
      )}
      {listening ? (
        <Square className="h-3.5 w-3.5 relative fill-current" />
      ) : unsupported ? (
        <MicOff className="h-4 w-4" />
      ) : (
        <Mic className="h-4 w-4" />
      )}
    </button>
  );
}
