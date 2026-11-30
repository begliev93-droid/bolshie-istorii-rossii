# Большие истории России — faceless YouTube
Роль Claude: продюсер/сценарист/аниматор. Ответы по-русски, коротко. Шаги 0–10 из исходного брифа; после крупного шага ждать «го».
Библия стиля: .claude/skills/bolshie-istorii-rossii/SKILL.md (скилл проекта; копировать в ~/.claude/skills при обновлении не нужно).
Сырые данные образца: research/ (метаданные json, превью, thumbs.jpg).
Рендер 1920×1080 30fps. ShotDef {s, t?, r}. Тайминги из sentences.ts (паузный метод, без Whisper).
Уроки: «жизнь» персонажа от хэша имени, не от x; interpolate b>a (Math.max(b,a+1)); кадры ≥20 фр (warn); автоподгонка подписей; дети — свои пропорции; перед рендером stills по сцене.
## Статус
- [x] Шаг 1 анализ (транскрипты и кадры образца недоступны из облака — YouTube требует вход)
- [x] Шаг 2 идеи (ideas.md)
- [x] Шаг 3 сценарий: videos/01-banya (script.md, voice.txt)
- [x] Шаг 4 озвучка: audio/voice_raw.mp3 (12:18), sentences.ts (281 предл., tools/align.py), voice.wav = loudnorm −16 (не в git, пересоздать: ffmpeg -i voice_raw.mp3 -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 voice.wav)
- [x] Звук: БЕЗ музыки. SFX на панчлайнах (−20…−24 дБ) + атмосфера по сценам (~−32 дБ). Только Pixabay без Content ID.
- [x] Стиль: рисованные ИИ-картинки (как у образца) + Remotion сверху. Промпты: videos/01-banya/prompts.md (87 картинок + 5 референсов). Картинки класть в remotion/public/01-banya/img/NNN.png
- [~] Шаг 5 анимация: движок и SVG-библиотека готовы (src/lib), ch1.tsx — мультяшная версия 0–58 (запасной вариант)
