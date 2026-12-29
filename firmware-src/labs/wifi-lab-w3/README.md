# W3 الإنترنت والذكاء الاصطناعي

المسار: **Wi‑Fi** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `wifi-lab-w3`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/wifi-lab-w3 -e wifi-lab-w3                 # compile
uv run pio run -d labs/wifi-lab-w3 -e wifi-lab-w3 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)

## تطبيق مصاحب

- [`apps/ai-gateway`](../../apps/ai-gateway/README.md)
