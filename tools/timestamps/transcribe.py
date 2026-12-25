"""Transcribe every recording with word-level timings.

Usage: python transcribe.py <media folder> <output words.json>
Set WHISPER_MODEL to a model name or a local model folder (default: small.en).
"""

import json
import os
import sys

import av
import numpy as np
from faster_whisper import WhisperModel

SAMPLE_RATE = 16_000


def load_audio(path: str) -> np.ndarray:
    """Decode a recording to 16 kHz mono floats, as Whisper expects."""
    chunks = []
    with av.open(path) as container:
        resampler = av.AudioResampler(format="s16", layout="mono", rate=SAMPLE_RATE)
        for frame in container.decode(audio=0):
            chunks.extend(f.to_ndarray().reshape(-1) for f in resampler.resample(frame))
        chunks.extend(f.to_ndarray().reshape(-1) for f in resampler.resample(None))
    return np.concatenate(chunks).astype(np.float32) / 32768.0


def main(media_dir: str, out_path: str) -> None:
    model = WhisperModel(os.environ.get("WHISPER_MODEL", "small.en"), device="cpu", compute_type="int8")
    result = {}
    for name in sorted(os.listdir(media_dir)):
        if not name.endswith((".mp3", ".m4a")):
            continue
        segments, info = model.transcribe(load_audio(os.path.join(media_dir, name)), word_timestamps=True, beam_size=5)
        words = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segments for w in s.words]
        result[name] = {"duration": round(info.duration, 1), "words": words}
        print(f"{name}: {info.duration:.0f} s, {len(words)} words", flush=True)
    with open(out_path, "w") as f:
        json.dump(result, f)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
