# S7 السماعة

المسار: **الصوت** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `sound-lab-s7`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/sound-lab-s7 -e sound-lab-s7                 # compile
uv run pio run -d labs/sound-lab-s7 -e sound-lab-s7 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`sound-kit`](../../kit/lib/sound-kit/)
