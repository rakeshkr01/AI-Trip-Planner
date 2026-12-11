
import sys
import json
from faster_whisper import WhisperModel

model = WhisperModel(
    "small",
    device="cpu",
    compute_type="int8"
)

def main():
    if len(sys.argv) < 3:
        raise ValueError("Audio path and language are required.")

    audio_path = sys.argv[1]
    selected_language = sys.argv[2]

    language_map = {
        "English": "en",
        "Hindi": "hi",
        "Hinglish": None
    }

    language = language_map.get(selected_language)

    segments, info = model.transcribe(
        audio_path,
        language=language,
        beam_size=5,
        vad_filter=True,
        condition_on_previous_text=False
    )

    transcript = " ".join(
        segment.text.strip()
        for segment in segments
        if segment.text.strip()
    )

    print(json.dumps({
        "success": True,
        "transcript": transcript,
        "detected_language": info.language
    }, ensure_ascii=False))

if __name__ == "__main__":
    try:
        main()
    except Exception as error:
        print(json.dumps({
            "success": False,
            "error": str(error)
        }), file=sys.stderr)
        sys.exit(1)
