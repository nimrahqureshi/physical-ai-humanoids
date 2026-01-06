---
id: voice-to-action
title: Voice-to-Action
---

## Voice Control with Whisper

- Use OpenAI Whisper for speech recognition
- Map recognized text to ROS 2 commands

### Example

```python
import whisper

model = whisper.load_model("base")
result = model.transcribe("audio.wav")
print(result["text"])
