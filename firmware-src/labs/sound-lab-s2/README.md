# S2 الشدة

المسار: **الصوت** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `sound-lab-s2`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/sound-lab-s2 -e sound-lab-s2                 # compile
uv run pio run -d labs/sound-lab-s2 -e sound-lab-s2 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`sound-kit`](../../kit/lib/sound-kit/)
