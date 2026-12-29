# فحص الأطراف

المسار: **الشاشة والإدخال** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `pin-check`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/pin-check -e pin-check                 # compile
uv run pio run -d labs/pin-check -e pin-check -t upload -t monitor   # flash + watch
```
