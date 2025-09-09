
import React, { useState, useEffect } from "react";

const countries = {
  "en-GB": "English",
  "hi-IN": "Hindi",
  "fr-FR": "French",
  "es-ES": "Spanish",
  "de-DE": "German",
  "ta-IN": "Tamil",
  "te-IN": "Telugu",
  // 👉 Add more if you like
};

export default function Translator() {
  const [fromText, setFromText] = useState("");
  const [toText, setToText] = useState("");
  const [fromLang, setFromLang] = useState("en-GB");
  const [toLang, setToLang] = useState("hi-IN");
  const [loading, setLoading] = useState(false);

  // 🔄 Swap languages + text
  const handleExchange = () => {
    setFromText(toText);
    setToText(fromText);
    setFromLang(toLang);
    setToLang(fromLang);
  };

  // 📝 Translate text
  const handleTranslate = async () => {
    if (!fromText.trim()) return;
    setLoading(true);
    setToText("");

    try {
      const encodedText = encodeURIComponent(fromText);
      const apiUrl = `https://api.mymemory.translated.net/get?q=${encodedText}&langpair=${fromLang}|${toLang}`;

      const res = await fetch(apiUrl);
      const data = await res.json();

      let translated = data.responseData.translatedText;

      if (data.matches) {
        data.matches.forEach((match) => {
          if (match.translation && parseFloat(match.quality) > 80) {
            translated = match.translation;
          }
        });
      }

      setToText(translated || "No accurate translation found.");
    } catch (err) {
      console.error("Translation error:", err);
      setToText("Error in translation.");
    } finally {
      setLoading(false);
    }
  };

  // 📋 Copy to clipboard
  const handleCopy = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
  };

  // 🔊 Speak aloud
  const handleSpeak = (text, lang) => {
    if (!text) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-950 to-black p-4">
      <div className="w-full max-w-3xl p-6 rounded-2xl">
        {/* Textareas */}
        <div className="grid grid-cols-2 gap-4">
          <textarea
            className="w-full h-40 p-3 rounded-xl border border-gray-600 bg-transparent text-white placeholder-gray-400 resize-none"
            placeholder="Enter text"
            value={fromText}
            onChange={(e) => setFromText(e.target.value)}
          ></textarea>

          <textarea
            className="w-full h-40 p-3 rounded-xl border border-gray-600 bg-transparent text-white placeholder-gray-400 resize-none"
            placeholder={loading ? "Translating..." : "Translation"}
            value={toText}
            readOnly
          ></textarea>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-4 text-white">
          <div className="flex items-center gap-2">
            <select
              value={fromLang}
              onChange={(e) => setFromLang(e.target.value)}
              className="bg-indigo-900 text-white p-2 rounded"
            >
              {Object.entries(countries).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>

            <button
              onClick={handleExchange}
              className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              🔄
            </button>

            <select
              value={toLang}
              onChange={(e) => setToLang(e.target.value)}
              className="bg-indigo-900 text-white p-2 rounded"
            >
              {Object.entries(countries).map(([code, name]) => (
                <option key={code} value={code}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleCopy(fromText)}
              className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              📋 From
            </button>
            <button
              onClick={() => handleSpeak(fromText, fromLang)}
              className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              🔊 From
            </button>
            <button
              onClick={() => handleCopy(toText)}
              className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              📋 To
            </button>
            <button
              onClick={() => handleSpeak(toText, toLang)}
              className="px-3 py-2 bg-gray-700 rounded hover:bg-gray-600"
            >
              🔊 To
            </button>
          </div>
        </div>

        {/* Translate button */}
        <button
          onClick={handleTranslate}
          className="w-full mt-6 py-3 text-lg bg-indigo-800 hover:bg-indigo-700 rounded-xl text-white"
        >
          Translate
        </button>
      </div>
    </div>
  );
}
