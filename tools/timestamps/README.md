# Answer timestamps

`src/content/timestamps.json` records where in each recording every answer is given. The results page uses it
for the "Listen again – Play from 1:39" buttons.

Speech recognition (faster-whisper, `small.en` model) gives the time of every word in the recordings. Each
answer explanation's quote of the speaker is then matched to those words.

Run these from the project root:

```bash
python3 -m venv tools/timestamps/.venv
tools/timestamps/.venv/bin/pip install -r tools/timestamps/requirements.txt

# 1. Word timings for every recording (a few minutes; downloads the model the first time)
tools/timestamps/.venv/bin/python tools/timestamps/transcribe.py public/media tools/timestamps/words.json

# 2. The quotes and answers from the lesson files
node tools/timestamps/extract_keys.mjs tools/timestamps/keys.json

# 3. Match them and write the times
python3 tools/timestamps/align.py tools/timestamps/words.json tools/timestamps/keys.json src/content/timestamps.json
```

`align.py` prints every match with the words heard at that moment, so you can check them. It also warns if a
time is out of question order. Then run `npm test`: it checks that every question has a time and that the
times are in order.

If the model download fails, set `WHISPER_MODEL` to a folder that contains the model files
(`config.json`, `model.bin`, `tokenizer.json`, `vocabulary.txt` from `Systran/faster-whisper-small.en`).
