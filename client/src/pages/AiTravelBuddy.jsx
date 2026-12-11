
// import { useEffect, useRef, useState } from "react";
// import NavigationBar from "../components/Navbar";
// import "./AiTravelBuddy.css";

// const suggestions = [
//   "Help me plan a 3-day trip",
//   "What should I pack for Manali?",
//   "Suggest budget-friendly destinations",
//   "Give me safety tips for travelling",
// ];

// function AiTravelBuddy() {
//   const [language, setLanguage] = useState("Hinglish");
//   const [message, setMessage] = useState("");
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [listening, setListening] = useState(false);
//   const [speaking, setSpeaking] = useState(false);
//   const [voiceEnabled, setVoiceEnabled] = useState(true);
//   const [availableVoices, setAvailableVoices] = useState([]);

//   const mediaRecorderRef = useRef(null);
//   const audioStreamRef = useRef(null);
//   const audioChunksRef = useRef([]);
//   const messagesRef = useRef([]);
//   const loadingRef = useRef(false);
//   const mountedRef = useRef(true);

//   useEffect(() => {
//     messagesRef.current = messages;
//   }, [messages]);

//   useEffect(() => {
//     loadingRef.current = loading;
//   }, [loading]);

//   useEffect(() => {
//     mountedRef.current = true;

//     if (!("speechSynthesis" in window)) {
//       return () => {
//         mountedRef.current = false;
//       };
//     }

//     const loadVoices = () => {
//       if (mountedRef.current) {
//         setAvailableVoices(window.speechSynthesis.getVoices());
//       }
//     };

//     loadVoices();
//     window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

//     return () => {
//       mountedRef.current = false;

//       if (mediaRecorderRef.current?.state === "recording") {
//         mediaRecorderRef.current.stop();
//       }

//       audioStreamRef.current?.getTracks().forEach((track) => track.stop());
//       window.speechSynthesis.cancel();
//       window.speechSynthesis.removeEventListener(
//         "voiceschanged",
//         loadVoices
//       );
//     };
//   }, []);

//   const getSpeechLanguage = () => {
//     if (language === "Hindi") return "hi-IN";
//     if (language === "Hinglish") return "hi-IN";
//     return "en-IN";
//   };

//   const getPreferredVoice = () => {
//     const voices =
//       availableVoices.length > 0
//         ? availableVoices
//         : window.speechSynthesis?.getVoices() || [];

//     const preferences = {
//       Hindi: ["hi-IN", "hi"],
//       English: ["en-IN", "en-US", "en-GB"],
//       Hinglish: ["hi-IN", "hi", "en-IN", "en-US"],
//     };

//     const preferredLanguages =
//       preferences[language] || preferences.English;

//     for (const preferredLanguage of preferredLanguages) {
//       const voice = voices.find(
//         (item) =>
//           item.lang.toLowerCase() === preferredLanguage.toLowerCase()
//       );

//       if (voice) return voice;
//     }

//     return null;
//   };

//   const speakResponse = (text) => {
//     if (!voiceEnabled || !("speechSynthesis" in window)) return;

//     window.speechSynthesis.cancel();

//     const utterance = new SpeechSynthesisUtterance(text);
//     const selectedVoice = getPreferredVoice();

//     utterance.lang = selectedVoice?.lang || getSpeechLanguage();

//     if (selectedVoice) {
//       utterance.voice = selectedVoice;
//     }

//     utterance.rate = 0.95;
//     utterance.pitch = 1;
//     utterance.volume = 1;

//     utterance.onstart = () => {
//       if (mountedRef.current) setSpeaking(true);
//     };

//     utterance.onend = () => {
//       if (mountedRef.current) setSpeaking(false);
//     };

//     utterance.onerror = (event) => {
//       if (mountedRef.current) {
//         setSpeaking(false);

//         if (
//           event.error !== "canceled" &&
//           event.error !== "interrupted"
//         ) {
//           setError("Voice playback failed. Check your browser voice settings.");
//         }
//       }
//     };

//     window.speechSynthesis.speak(utterance);
//   };

//   const sendMessage = async (value = message, options = {}) => {
//     const trimmedMessage = value.trim();

//     if (!trimmedMessage || loadingRef.current) return;

//     const isVoiceInput = options.voiceInput === true;
//     const token = localStorage.getItem("token");

//     if (!token) {
//       setError("Your session has expired. Please login again.");
//       return;
//     }

//     const previousHistory = messagesRef.current
//       .filter(
//         (item) =>
//           item.role === "user" || item.role === "assistant"
//       )
//       .slice(-10)
//       .map((item) => ({
//         role: item.role,
//         content: item.text,
//       }));

//     const updatedMessages = [
//       ...messagesRef.current,
//       { role: "user", text: trimmedMessage },
//       { role: "assistant", text: "" },
//     ];

//     messagesRef.current = updatedMessages;
//     setMessages(updatedMessages);

//     const assistantIndex = updatedMessages.length - 1;

//     setMessage("");
//     setError("");
//     loadingRef.current = true;
//     setLoading(true);

//     let completeReply = "";

//     try {
//       const response = await fetch(
//         "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai-chat/chat/stream",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             Authorization: `Bearer ${token}`,
//           },
//           body: JSON.stringify({
//             message: trimmedMessage,
//             language,
//             history: previousHistory,
//           }),
//         }
//       );

//       if (!response.ok) {
//         let data = {};

//         try {
//           data = await response.json();
//         } catch {
//           data = {};
//         }

//         if (response.status === 401) {
//           throw new Error(
//             "Your login session is invalid or expired. Please login again."
//           );
//         }

//         throw new Error(data.message || "Unable to get an AI response.");
//       }

//       if (!response.body) {
//         throw new Error("Streaming is not supported.");
//       }

//       const reader = response.body.getReader();
//       const decoder = new TextDecoder();
//       let buffer = "";

//       const updateReply = (text) => {
//         if (!mountedRef.current) return;

//         const currentMessages = [...messagesRef.current];

//         currentMessages[assistantIndex] = {
//           role: "assistant",
//           text,
//         };

//         messagesRef.current = currentMessages;
//         setMessages(currentMessages);
//       };

//       const processEvent = (event) => {
//         const dataLine = event
//           .split("\n")
//           .find((line) => line.startsWith("data: "));

//         if (!dataLine) return;

//         const data = JSON.parse(dataLine.slice(6));

//         if (data.error) {
//           throw new Error(data.error);
//         }

//         if (data.token) {
//           completeReply += data.token;
//           updateReply(completeReply);
//         }
//       };

//       while (true) {
//         const { done, value } = await reader.read();

//         if (done) break;

//         buffer += decoder.decode(value, { stream: true });

//         const events = buffer.split("\n\n");
//         buffer = events.pop() || "";

//         for (const event of events) {
//           if (event.trim()) processEvent(event);
//         }
//       }

//       buffer += decoder.decode();

//       if (buffer.trim()) {
//         processEvent(buffer);
//       }

//       if (!completeReply.trim()) {
//         throw new Error("AI response was empty. Please try again.");
//       }

//       if (isVoiceInput) {
//         speakResponse(completeReply);
//       }
//     } catch (err) {
//       console.error("AI Travel Buddy Error:", err);

//       const currentMessages = messagesRef.current.filter(
//         (_, index) => index !== assistantIndex
//       );

//       messagesRef.current = currentMessages;

//       if (mountedRef.current) {
//         setMessages(currentMessages);
//         setError(
//           err.message === "Failed to fetch"
//             ? "Cannot connect to the server. Please check whether your backend is running."
//             : err.message
//         );
//       }
//     } finally {
//       loadingRef.current = false;

//       if (mountedRef.current) {
//         setLoading(false);
//       }
//     }
//   };

//   const startListening = async () => {
//     if (loadingRef.current) return;

//     if (listening) {
//       if (mediaRecorderRef.current?.state === "recording") {
//         mediaRecorderRef.current.stop();
//       }
//       return;
//     }

//     if (
//       !navigator.mediaDevices?.getUserMedia ||
//       !window.MediaRecorder
//     ) {
//       setError("Audio recording is not supported. Please use the latest Chrome.");
//       return;
//     }

//     const token = localStorage.getItem("token");

//     if (!token) {
//       setError("Your session has expired. Please login again.");
//       return;
//     }

//     try {
//       setError("");
//       setMessage("");

//       window.speechSynthesis?.cancel();
//       setSpeaking(false);

//       const stream = await navigator.mediaDevices.getUserMedia({
//         audio: true,
//       });

//       if (!mountedRef.current) {
//         stream.getTracks().forEach((track) => track.stop());
//         return;
//       }

//       audioStreamRef.current = stream;
//       audioChunksRef.current = [];

//       const mimeTypes = [
//         "audio/webm;codecs=opus",
//         "audio/webm",
//         "audio/ogg",
//       ];

//       const supportedType = mimeTypes.find((type) =>
//         MediaRecorder.isTypeSupported(type)
//       );

//       const recorder = supportedType
//         ? new MediaRecorder(stream, { mimeType: supportedType })
//         : new MediaRecorder(stream);

//       mediaRecorderRef.current = recorder;

//       recorder.ondataavailable = (event) => {
//         if (event.data && event.data.size > 0) {
//           audioChunksRef.current.push(event.data);
//         }
//       };

//       recorder.onerror = () => {
//         if (mountedRef.current) {
//           setError("Recording failed. Please check your microphone.");
//           setListening(false);
//         }

//         stream.getTracks().forEach((track) => track.stop());
//       };

//       recorder.onstop = async () => {
//         if (mountedRef.current) setListening(false);

//         stream.getTracks().forEach((track) => track.stop());
//         audioStreamRef.current = null;

//         const audioBlob = new Blob(audioChunksRef.current, {
//           type: recorder.mimeType || "audio/webm",
//         });

//         audioChunksRef.current = [];

//         if (!audioBlob.size) {
//           if (mountedRef.current) {
//             setError("No audio was recorded. Please try again.");
//           }
//           return;
//         }

//         const formData = new FormData();
//         formData.append("audio", audioBlob, "recording.webm");
//         formData.append("language", language);

//         try {
//           loadingRef.current = true;
//           if (mountedRef.current) {
//             setLoading(true);
//             setError("");
//           }

//           const response = await fetch(
//             "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai-chat/transcribe",
//             {
//               method: "POST",
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//               body: formData,
//             }
//           );

//           let data = {};

//           try {
//             data = await response.json();
//           } catch {
//             data = {};
//           }

//           if (!response.ok || !data.success) {
//             throw new Error(data.message || "Voice transcription failed.");
//           }

//           const transcript = data.transcript?.trim();

//           if (!transcript) {
//             throw new Error("No speech recognized. Please try again.");
//           }

//           if (mountedRef.current) setMessage(transcript);

//           loadingRef.current = false;
//           if (mountedRef.current) setLoading(false);

//           await sendMessage(transcript, { voiceInput: true });
//         } catch (error) {
//           console.error("Voice transcription error:", error);

//           if (mountedRef.current) {
//             setError(error.message || "Unable to process your voice.");
//           }
//         } finally {
//           loadingRef.current = false;

//           if (mountedRef.current) {
//             setLoading(false);
//           }
//         }
//       };

//       recorder.start();
//       setListening(true);
//     } catch (error) {
//       console.error("Microphone error:", error);

//       if (mountedRef.current) {
//         setListening(false);

//         if (error.name === "NotAllowedError") {
//           setError("Microphone permission denied. Allow microphone access in Chrome.");
//         } else if (error.name === "NotFoundError") {
//           setError("Microphone not found. Check your Windows microphone.");
//         } else {
//           setError("Could not start recording. Please try again.");
//         }
//       }

//       audioStreamRef.current?.getTracks().forEach((track) => track.stop());
//       audioStreamRef.current = null;
//     }
//   };

//   const changeLanguage = (value) => {
//     if (mediaRecorderRef.current?.state === "recording") {
//       mediaRecorderRef.current.stop();
//     }

//     window.speechSynthesis?.cancel();

//     setMessage("");
//     setListening(false);
//     setSpeaking(false);
//     setLanguage(value);
//     setError("");
//   };

//   const toggleVoice = () => {
//     if (voiceEnabled) {
//       window.speechSynthesis?.cancel();
//       setSpeaking(false);
//     }

//     setVoiceEnabled((previous) => !previous);
//   };

//   return (
//     <>
//       <NavigationBar />

//       <main className="buddy-page">
//         <section className="buddy-header">
//           <div>
//             <span className="buddy-eyebrow">
//               YOUR PERSONAL TRAVEL ASSISTANT
//             </span>

//             <h1>
//               Meet Your <span>AI Travel Buddy</span>
//             </h1>

//             <p>
//               Ask travel questions, get preparation guidance and make
//               your journey easier through one simple conversation.
//             </p>
//           </div>

//           <div className="buddy-language">
//             <label htmlFor="buddy-language">
//               Conversation language
//             </label>

//             <select
//               id="buddy-language"
//               value={language}
//               onChange={(e) => changeLanguage(e.target.value)}
//               disabled={loading || listening}
//             >
//               <option>English</option>
//               <option>Hindi</option>
//               <option>Hinglish</option>
//             </select>
//           </div>
//         </section>

//         <section className="buddy-workspace">
//           <div className="buddy-chat-panel">
//             <div className="buddy-chat-top">
//               <div className="buddy-avatar">AI</div>

//               <div>
//                 <h2>Travel Buddy</h2>

//                 <span>
//                   {listening
//                     ? "Recording your voice..."
//                     : loading
//                       ? "Preparing your answer..."
//                       : speaking
//                         ? "Speaking..."
//                         : "Personal travel assistance"}
//                 </span>
//               </div>

//               <span className="buddy-mode">LOCAL AI</span>
//             </div>

//             <div className="buddy-messages">
//               {messages.length === 0 && (
//                 <div className="buddy-welcome">
//                   <span className="buddy-welcome-label">
//                     WELCOME
//                   </span>

//                   <h2>Where would you like to go?</h2>

//                   <p>
//                     Start a conversation about destinations, travel
//                     preparation, packing, safety or your next adventure.
//                   </p>
//                 </div>
//               )}

//               {messages.map((item, index) => (
//                 <div
//                   className={`buddy-message ${item.role}`}
//                   key={index}
//                 >
//                   {item.text}
//                 </div>
//               ))}

//               {loading && (
//                 <div className="buddy-message assistant">
//                   AI Travel Buddy is thinking...
//                 </div>
//               )}

//               {error && (
//                 <div className="buddy-setup-note">
//                   {error}
//                 </div>
//               )}

//               <div className="buddy-suggestions">
//                 <span>TRY ASKING</span>

//                 <div>
//                   {suggestions.map((item) => (
//                     <button
//                       type="button"
//                       key={item}
//                       onClick={() => sendMessage(item)}
//                       disabled={loading || listening}
//                     >
//                       {item}
//                     </button>
//                   ))}
//                 </div>
//               </div>
//             </div>

//             <form
//               className="buddy-input-area"
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 sendMessage();
//               }}
//             >
//               <input
//                 type="text"
//                 value={message}
//                 onChange={(e) => setMessage(e.target.value)}
//                 placeholder={`Ask your travel buddy in ${language}...`}
//                 disabled={loading || listening}
//               />

//               <button
//                 type="button"
//                 className="buddy-mic-button"
//                 onClick={startListening}
//                 disabled={loading}
//                 title={listening ? "Stop recording" : "Start voice recording"}
//               >
//                 {listening ? "STOP" : "MIC"}
//               </button>

//               <button
//                 type="submit"
//                 className="buddy-send-button"
//                 disabled={!message.trim() || loading || listening}
//               >
//                 {loading ? "..." : "Send"}
//               </button>
//             </form>

//             <div className="buddy-input-footnote">
//               <button
//                 type="button"
//                 onClick={toggleVoice}
//               >
//                 {voiceEnabled
//                   ? "Voice replies: ON"
//                   : "Voice replies: OFF"}
//               </button>

//               <span>
//                 {listening
//                   ? "Speak now, then press STOP to send."
//                   : speaking
//                     ? "AI is speaking its response."
//                     : "Press MIC to speak with your AI Travel Buddy."}
//               </span>
//             </div>
//           </div>

//           <aside className="buddy-side-panel">
//             <span className="buddy-side-eyebrow">
//               TRAVEL SUPPORT
//             </span>

//             <h2>How can I help?</h2>

//             <p>
//               Your travel assistant is designed to support you before
//               and during your journey.
//             </p>

//             <div className="buddy-support-item">
//               <span>01</span>

//               <div>
//                 <h3>Trip Guidance</h3>
//                 <p>
//                   Ideas for destinations, activities and travel plans.
//                 </p>
//               </div>
//             </div>

//             <div className="buddy-support-item">
//               <span>02</span>

//               <div>
//                 <h3>Smart Packing</h3>
//                 <p>
//                   Preparation suggestions based on your destination.
//                 </p>
//               </div>
//             </div>

//             <div className="buddy-support-item">
//               <span>03</span>

//               <div>
//                 <h3>Local Information</h3>
//                 <p>
//                   Useful guidance about places, transport and local travel.
//                 </p>
//               </div>
//             </div>

//             <div className="buddy-support-item">
//               <span>04</span>

//               <div>
//                 <h3>Travel Safety</h3>
//                 <p>
//                   Practical precautions and emergency preparation tips.
//                 </p>
//               </div>
//             </div>

//             <div className="buddy-side-footer">
//               <strong>One companion. Every journey.</strong>
//               <span>AI Travel Planner</span>
//             </div>
//           </aside>
//         </section>
//       </main>
//     </>
//   );
// }

// export default AiTravelBuddy;




import { useEffect, useRef, useState } from "react";
import NavigationBar from "../components/Navbar";
import "./AiTravelBuddy.css";

const suggestions = [
  "Help me plan a 3-day trip",
  "What should I pack for Manali?",
  "Suggest budget-friendly destinations",
  "Give me safety tips for travelling",
];

function AiTravelBuddy() {
  const [language, setLanguage] = useState("Hinglish");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [availableVoices, setAvailableVoices] = useState([]);

  const mediaRecorderRef = useRef(null);
  const audioStreamRef = useRef(null);
  const audioChunksRef = useRef([]);
  const messagesRef = useRef([]);
  const loadingRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    loadingRef.current = loading;
  }, [loading]);

  useEffect(() => {
    mountedRef.current = true;

    if (!("speechSynthesis" in window)) {
      return () => {
        mountedRef.current = false;
      };
    }

    const loadVoices = () => {
      if (mountedRef.current) {
        setAvailableVoices(window.speechSynthesis.getVoices());
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);

    return () => {
      mountedRef.current = false;

      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }

      audioStreamRef.current?.getTracks().forEach((track) => track.stop());
      window.speechSynthesis.cancel();
      window.speechSynthesis.removeEventListener(
        "voiceschanged",
        loadVoices
      );
    };
  }, []);

  const getSpeechLanguage = () => {
    if (language === "Hindi") return "hi-IN";
    if (language === "Hinglish") return "hi-IN";
    return "en-IN";
  };

  const getPreferredVoice = () => {
    const voices =
      availableVoices.length > 0
        ? availableVoices
        : window.speechSynthesis?.getVoices() || [];

    const preferences = {
      Hindi: ["hi-IN", "hi"],
      English: ["en-IN", "en-US", "en-GB"],
      Hinglish: ["hi-IN", "hi", "en-IN", "en-US"],
    };

    const preferredLanguages =
      preferences[language] || preferences.English;

    for (const preferredLanguage of preferredLanguages) {
      const voice = voices.find(
        (item) =>
          item.lang.toLowerCase() === preferredLanguage.toLowerCase()
      );

      if (voice) return voice;
    }

    return null;
  };

  const speakResponse = (text) => {
    if (!voiceEnabled || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const selectedVoice = getPreferredVoice();

    utterance.lang = selectedVoice?.lang || getSpeechLanguage();

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    utterance.onstart = () => {
      if (mountedRef.current) setSpeaking(true);
    };

    utterance.onend = () => {
      if (mountedRef.current) setSpeaking(false);
    };

    utterance.onerror = (event) => {
      if (mountedRef.current) {
        setSpeaking(false);

        if (
          event.error !== "canceled" &&
          event.error !== "interrupted"
        ) {
          setError("Voice playback failed. Check your browser voice settings.");
        }
      }
    };

    window.speechSynthesis.speak(utterance);
  };

  const sendMessage = async (value = message, options = {}) => {
    const trimmedMessage = value.trim();

    if (!trimmedMessage || loadingRef.current) return;

    const isVoiceInput = options.voiceInput === true;
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Your session has expired. Please login again.");
      return;
    }

    const previousHistory = messagesRef.current
      .filter(
        (item) =>
          item.role === "user" || item.role === "assistant"
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        content: item.text,
      }));

    const updatedMessages = [
      ...messagesRef.current,
      { role: "user", text: trimmedMessage },
      { role: "assistant", text: "" },
    ];

    messagesRef.current = updatedMessages;
    setMessages(updatedMessages);

    const assistantIndex = updatedMessages.length - 1;

    setMessage("");
    setError("");
    loadingRef.current = true;
    setLoading(true);

    let completeReply = "";

    try {
      const response = await fetch(
        "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai-chat/chat/stream",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            message: trimmedMessage,
            language,
            history: previousHistory,
          }),
        }
      );

      if (!response.ok) {
        let data = {};

        try {
          data = await response.json();
        } catch {
          data = {};
        }

        if (response.status === 401) {
          throw new Error(
            "Your login session is invalid or expired. Please login again."
          );
        }

        throw new Error(data.message || "Unable to get an AI response.");
      }

      if (!response.body) {
        throw new Error("Streaming is not supported.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      const updateReply = (text) => {
        if (!mountedRef.current) return;

        const currentMessages = [...messagesRef.current];

        currentMessages[assistantIndex] = {
          role: "assistant",
          text,
        };

        messagesRef.current = currentMessages;
        setMessages(currentMessages);
      };

      const processEvent = (event) => {
        const dataLine = event
          .split("\n")
          .find((line) => line.startsWith("data: "));

        if (!dataLine) return;

        const data = JSON.parse(dataLine.slice(6));

        if (data.error) {
          throw new Error(data.error);
        }

        if (data.token) {
          completeReply += data.token;
          updateReply(completeReply);
        }
      };

      while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split("\n\n");
        buffer = events.pop() || "";

        for (const event of events) {
          if (event.trim()) processEvent(event);
        }
      }

      buffer += decoder.decode();

      if (buffer.trim()) {
        processEvent(buffer);
      }

      if (!completeReply.trim()) {
        throw new Error("AI response was empty. Please try again.");
      }

      if (isVoiceInput) {
        speakResponse(completeReply);
      }
    } catch (err) {
      console.error("AI Travel Buddy Error:", err);

      const currentMessages = messagesRef.current.filter(
        (_, index) => index !== assistantIndex
      );

      messagesRef.current = currentMessages;

      if (mountedRef.current) {
        setMessages(currentMessages);
        setError(
          err.message === "Failed to fetch"
            ? "Cannot connect to the server. Please check whether your backend is running."
            : err.message
        );
      }
    } finally {
      loadingRef.current = false;

      if (mountedRef.current) {
        setLoading(false);
      }
    }
  };

  const startListening = async () => {
    if (loadingRef.current) return;

    if (listening) {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
      }
      return;
    }

    if (
      !navigator.mediaDevices?.getUserMedia ||
      !window.MediaRecorder
    ) {
      setError("Audio recording is not supported. Please use the latest Chrome.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Your session has expired. Please login again.");
      return;
    }

    try {
      setError("");
      setMessage("");

      window.speechSynthesis?.cancel();
      setSpeaking(false);

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      if (!mountedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      audioStreamRef.current = stream;
      audioChunksRef.current = [];

      const mimeTypes = [
        "audio/webm;codecs=opus",
        "audio/webm",
        "audio/ogg",
      ];

      const supportedType = mimeTypes.find((type) =>
        MediaRecorder.isTypeSupported(type)
      );

      const recorder = supportedType
        ? new MediaRecorder(stream, { mimeType: supportedType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onerror = () => {
        if (mountedRef.current) {
          setError("Recording failed. Please check your microphone.");
          setListening(false);
        }

        stream.getTracks().forEach((track) => track.stop());
      };

      recorder.onstop = async () => {
        if (mountedRef.current) setListening(false);

        stream.getTracks().forEach((track) => track.stop());
        audioStreamRef.current = null;

        const audioBlob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });

        audioChunksRef.current = [];

        if (!audioBlob.size) {
          if (mountedRef.current) {
            setError("No audio was recorded. Please try again.");
          }
          return;
        }

        const formData = new FormData();
        formData.append("audio", audioBlob, "recording.webm");
        formData.append("language", language);

        try {
          loadingRef.current = true;
          if (mountedRef.current) {
            setLoading(true);
            setError("");
          }

          const response = await fetch(
            "http://https://ai-trip-planner-backend-2gjp.onrender.com/api/ai-chat/transcribe",
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${token}`,
              },
              body: formData,
            }
          );

          let data = {};

          try {
            data = await response.json();
          } catch {
            data = {};
          }

          if (!response.ok || !data.success) {
            throw new Error(data.message || "Voice transcription failed.");
          }

          const transcript = data.transcript?.trim();

          if (!transcript) {
            throw new Error("No speech recognized. Please try again.");
          }

          if (mountedRef.current) setMessage(transcript);

          loadingRef.current = false;
          if (mountedRef.current) setLoading(false);

          await sendMessage(transcript, { voiceInput: true });
        } catch (error) {
          console.error("Voice transcription error:", error);

          if (mountedRef.current) {
            setError(error.message || "Unable to process your voice.");
          }
        } finally {
          loadingRef.current = false;

          if (mountedRef.current) {
            setLoading(false);
          }
        }
      };

      recorder.start();
      setListening(true);
    } catch (error) {
      console.error("Microphone error:", error);

      if (mountedRef.current) {
        setListening(false);

        if (error.name === "NotAllowedError") {
          setError("Microphone permission denied. Allow microphone access in Chrome.");
        } else if (error.name === "NotFoundError") {
          setError("Microphone not found. Check your Windows microphone.");
        } else {
          setError("Could not start recording. Please try again.");
        }
      }

      audioStreamRef.current?.getTracks().forEach((track) => track.stop());
      audioStreamRef.current = null;
    }
  };

  const changeLanguage = (value) => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }

    window.speechSynthesis?.cancel();

    setMessage("");
    setListening(false);
    setSpeaking(false);
    setLanguage(value);
    setError("");
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
    }

    setVoiceEnabled((previous) => !previous);
  };

  return (
    <>
      <NavigationBar />

      <main className="buddy-page">
        <button
          type="button"
          className="buddy-back-button"
          onClick={() => window.history.back()}
        >
          <span aria-hidden="true">←</span>
          Back 
        </button>

        <section className="buddy-header">
          <div>
            <span className="buddy-eyebrow">
              YOUR PERSONAL TRAVEL ASSISTANT
            </span>

            <h1>
              Meet Your <span>AI Travel Buddy</span>
            </h1>

            <p>
              Ask travel questions, get preparation guidance and make
              your journey easier through one simple conversation.
            </p>
          </div>

          <div className="buddy-language">
            <label htmlFor="buddy-language">
              Conversation language
            </label>

            <select
              id="buddy-language"
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              disabled={loading || listening}
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Hinglish</option>
            </select>
          </div>
        </section>

        <section className="buddy-workspace">
          <div className="buddy-chat-panel">
            <div className="buddy-chat-top">
              <div className="buddy-avatar">AI</div>

              <div>
                <h2>Travel Buddy</h2>

                <span>
                  {listening
                    ? "Recording your voice..."
                    : loading
                      ? "Preparing your answer..."
                      : speaking
                        ? "Speaking..."
                        : "Personal travel assistance"}
                </span>
              </div>

              <span className="buddy-mode">LOCAL AI</span>
            </div>

            <div className="buddy-messages">
              {messages.length === 0 && (
                <div className="buddy-welcome">
                  <span className="buddy-welcome-label">
                    WELCOME
                  </span>

                  <h2>Where would you like to go?</h2>

                  <p>
                    Start a conversation about destinations, travel
                    preparation, packing, safety or your next adventure.
                  </p>
                </div>
              )}

              {messages.map((item, index) => (
                <div
                  className={`buddy-message ${item.role}`}
                  key={index}
                >
                  {item.text}
                </div>
              ))}

              {loading && (
                <div className="buddy-message assistant">
                  AI Travel Buddy is thinking...
                </div>
              )}

              {error && (
                <div className="buddy-setup-note">
                  {error}
                </div>
              )}

              <div className="buddy-suggestions">
                <span>TRY ASKING</span>

                <div>
                  {suggestions.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => sendMessage(item)}
                      disabled={loading || listening}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form
              className="buddy-input-area"
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
            >
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Ask your travel buddy in ${language}...`}
                disabled={loading || listening}
              />

              <button
                type="button"
                className="buddy-mic-button"
                onClick={startListening}
                disabled={loading}
                title={listening ? "Stop recording" : "Start voice recording"}
              >
                {listening ? "STOP" : "MIC"}
              </button>

              <button
                type="submit"
                className="buddy-send-button"
                disabled={!message.trim() || loading || listening}
              >
                {loading ? "..." : "Send"}
              </button>
            </form>

            <div className="buddy-input-footnote">
              <button
                type="button"
                onClick={toggleVoice}
              >
                {voiceEnabled
                  ? "Voice replies: ON"
                  : "Voice replies: OFF"}
              </button>

              <span>
                {listening
                  ? "Speak now, then press STOP to send."
                  : speaking
                    ? "AI is speaking its response."
                    : "Press MIC to speak with your AI Travel Buddy."}
              </span>
            </div>
          </div>

          <aside className="buddy-side-panel">
            <span className="buddy-side-eyebrow">
              TRAVEL SUPPORT
            </span>

            <h2>How can I help?</h2>

            <p>
              Your travel assistant is designed to support you before
              and during your journey.
            </p>

            <div className="buddy-support-item">
              <span>01</span>

              <div>
                <h3>Trip Guidance</h3>
                <p>
                  Ideas for destinations, activities and travel plans.
                </p>
              </div>
            </div>

            <div className="buddy-support-item">
              <span>02</span>

              <div>
                <h3>Smart Packing</h3>
                <p>
                  Preparation suggestions based on your destination.
                </p>
              </div>
            </div>

            <div className="buddy-support-item">
              <span>03</span>

              <div>
                <h3>Local Information</h3>
                <p>
                  Useful guidance about places, transport and local travel.
                </p>
              </div>
            </div>

            <div className="buddy-support-item">
              <span>04</span>

              <div>
                <h3>Travel Safety</h3>
                <p>
                  Practical precautions and emergency preparation tips.
                </p>
              </div>
            </div>

            <div className="buddy-side-footer">
              <strong>One companion. Every journey.</strong>
              <span>AI Travel Planner</span>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}

export default AiTravelBuddy;
