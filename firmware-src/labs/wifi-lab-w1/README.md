# W1 مسح وانضمام

المسار: **Wi‑Fi** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `wifi-lab-w1`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/wifi-lab-w1 -e wifi-lab-w1                 # compile
uv run pio run -d labs/wifi-lab-w1 -e wifi-lab-w1 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)
