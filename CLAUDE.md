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
- [x] СТИЛЬ (решение пользователя 30.11): видео 01 делаем в МУЛЬТЯШНОЙ SVG-версии (марионетки), без ИИ-картинок. Вариант с картинками отложен; материалы остаются: Промпты: videos/01-banya/prompts.md (87 картинок + 5 референсов). Картинки класть в remotion/public/01-banya/img/NNN.png
- [x] Шаг 5 анимация: SVG-версия, все 281 предложение (src/ch/ch1–ch5.tsx, 280 кадров). Звук: синтез ffmpeg (public/sfx, без Content ID) — Pixabay недоступен из контейнера (Cloudflare + cdn закрыт)
- [x] Шаг 6 рендер: remotion/out/banya01_final.mp4 (1080p30, 12:21.6, −14 LUFS, TP −1.6; не в git, ~230 МБ). Рендер 1080p ≈ 40 мин на 4 ядрах
- [x] Шаг 7–8: thumb/thumb_A|B|C.jpg (композиция Thumb), youtube.txt
- [x] Канал: channel/ (channel.md — название, описание, ключевые слова, инструкция; banner_2560x1440.png, avatar_800.png — композиции Banner/Avatar). Слоган: «Любишь Россию — подписывайся!»

## Видео 02 — Оймякон
- [x] Шаг 3 сценарий: videos/02-oymyakon (script.md, voice.txt; факты — Википедия ru/en, 02.12)
- [x] Шаг 4 озвучка: audio/voice_raw.mp3 (9:38, −14,8 LUFS), sentences.ts (216 предл.). ⚠ последнее слово «Оймяконские» обрезано — ждём перегенерацию концовки (213–215)
- [x] Шаг 6 рендер: remotion/out/oymyakon02_final.mp4 (1080p30, 9:41.9, −14 LUFS, TP −2.2; на обрезанном последнем слове — затухание 0,18 с). Рендер ≈ 30 мин
- [x] Шаг 7–8: videos/02-oymyakon/thumb/thumb_A|B|C.jpg (композиция Thumb02), youtube.txt
- [x] Шаг 5 анимация: remotion/src/ch02 (o1, o2, sfx02, index), композиция Oymyakon02. Новое в библиотеке: lib/animals.tsx (Beast: лошадь/корова/бык), lib/yakut.tsx (сцены Якутии), Puppet.frost, lib/sfxlib.tsx (общий SFX)
