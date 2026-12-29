# R1 التوصيل والتخاطب

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r1`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r1 -e rfid-lab-r1                 # compile
uv run pio run -d labs/rfid-lab-r1 -e rfid-lab-r1 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`rfid-lab-kit`](../../kit/lib/rfid-lab-kit/)
