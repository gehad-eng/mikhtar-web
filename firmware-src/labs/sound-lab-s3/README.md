# S3 التحكم بالتصفيق

المسار: **الصوت** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `sound-lab-s3`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/sound-lab-s3 -e sound-lab-s3                 # compile
uv run pio run -d labs/sound-lab-s3 -e sound-lab-s3 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`sound-kit`](../../kit/lib/sound-kit/)
