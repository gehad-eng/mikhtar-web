# S4 المسجّل

المسار: **الصوت** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `sound-lab-s4`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/sound-lab-s4 -e sound-lab-s4                 # compile
uv run pio run -d labs/sound-lab-s4 -e sound-lab-s4 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`sound-kit`](../../kit/lib/sound-kit/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)

## اختبارات المضيف (بدون لوحة)

شغّل الاختبارات من جذر المشروع عبر `tools/host-tests.sh`:

- `labs/sound-lab-s4/test/host/sound_clips_test.cpp`
