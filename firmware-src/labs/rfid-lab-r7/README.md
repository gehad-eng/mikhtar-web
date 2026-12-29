# R7 مدير البطاقات

المسار: **RFID وNFC** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `rfid-lab-r7`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/rfid-lab-r7 -e rfid-lab-r7                 # compile
uv run pio run -d labs/rfid-lab-r7 -e rfid-lab-r7 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`door-rules`](../../kit/lib/door-rules/)
- [`rfid-kit`](../../kit/lib/rfid-kit/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)

## تطبيق مصاحب

- [`apps/door-app`](../../apps/door-app/README.md)

## اختبارات المضيف (بدون لوحة)

شغّل الاختبارات من جذر المشروع عبر `tools/host-tests.sh`:

- `labs/rfid-lab-r7/test/host/door_rules_test.cpp`
