# R3 من هناك

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r3`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r3 -e rfid-lab-r3                 # compile
uv run pio run -d labs/rfid-lab-r3 -e rfid-lab-r3 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`rfid-lab-kit`](../../kit/lib/rfid-lab-kit/)
