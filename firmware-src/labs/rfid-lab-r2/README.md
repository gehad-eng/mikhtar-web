# R2 أيقِظ بطاقة

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r2`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r2 -e rfid-lab-r2                 # compile
uv run pio run -d labs/rfid-lab-r2 -e rfid-lab-r2 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`rfid-lab-kit`](../../kit/lib/rfid-lab-kit/)
