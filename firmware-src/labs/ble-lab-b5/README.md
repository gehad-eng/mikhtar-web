# B5 تطبيق الهاتف

المسار: **Bluetooth LE** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `ble-lab-b5`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/ble-lab-b5 -e ble-lab-b5                 # compile
uv run pio run -d labs/ble-lab-b5 -e ble-lab-b5 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`ble-kit`](../../kit/lib/ble-kit/)

## تطبيق مصاحب

- [`apps/ble-app`](../../apps/ble-app/README.md)

## اختبارات المضيف (بدون لوحة)

شغّل الاختبارات من جذر المشروع عبر `tools/host-tests.sh`:

- `labs/ble-lab-b5/test/host/b5_canvas_test.cpp`
