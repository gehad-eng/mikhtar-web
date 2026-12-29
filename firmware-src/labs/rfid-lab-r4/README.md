# R4 داخل البطاقة

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r4`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r4 -e rfid-lab-r4                 # compile
uv run pio run -d labs/rfid-lab-r4 -e rfid-lab-r4 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`rfid-lab-kit`](../../kit/lib/rfid-lab-kit/)
