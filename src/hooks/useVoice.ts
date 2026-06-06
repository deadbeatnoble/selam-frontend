"use client";

import { useState, useCallback, useRef } from "react";
import { Language } from "@/lib/i18n";
import { createRecognition, speak, stopSpeaking, isSpeechRecognitionSupported } from "@/lib/voice";

export function useVoice(language: Language) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const supported = isSpeechRecognitionSupported();

  const startListening = useCallback(
    (onResult: (text: string) => void) => {
      if (!supported) return;
      stopSpeaking();
      const recognition = createRecognition(language);
      if (!recognition) return;

      recognitionRef.current = recognition;
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      setIsListening(true);
      recognition.start();
    },
    [language, supported]
  );

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
    setIsListening(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      setIsSpeaking(true);
      speak(text, language);
      setTimeout(() => setIsSpeaking(false), text.length * 60);
    },
    [language]
  );

  const stopAll = useCallback(() => {
    stopListening();
    stopSpeaking();
    setIsSpeaking(false);
  }, [stopListening]);

  return { isListening, isSpeaking, supported, startListening, stopListening, speakText, stopAll };
}
