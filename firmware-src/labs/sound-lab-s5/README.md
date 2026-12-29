# S5 الطيف

المسار: **الصوت** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `sound-lab-s5`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/sound-lab-s5 -e sound-lab-s5                 # compile
uv run pio run -d labs/sound-lab-s5 -e sound-lab-s5 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`sound-kit`](../../kit/lib/sound-kit/)

## اختبارات المضيف (بدون لوحة)

شغّل الاختبارات من جذر المشروع عبر `tools/host-tests.sh`:

- `labs/sound-lab-s5/test/host/sound_spectrum_test.cpp`
