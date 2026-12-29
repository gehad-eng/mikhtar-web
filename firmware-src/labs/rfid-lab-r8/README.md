# R8 أصدقاء البطاقات

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r8`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r8 -e rfid-lab-r8                 # compile
uv run pio run -d labs/rfid-lab-r8 -e rfid-lab-r8 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`door-rules`](../../kit/lib/door-rules/)
- [`rfid-kit`](../../kit/lib/rfid-kit/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)

## تطبيق مصاحب

- [`apps/friends-app`](../../apps/friends-app/README.md)
