# B6 لوحة مفاتيح ووسائط

المسار: **Bluetooth LE** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `ble-lab-b6`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/ble-lab-b6 -e ble-lab-b6                 # compile
uv run pio run -d labs/ble-lab-b6 -e ble-lab-b6 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`ble-kit`](../../kit/lib/ble-kit/)

## اختبارات المضيف (بدون لوحة)

شغّل الاختبارات من جذر المشروع عبر `tools/host-tests.sh`:

- `labs/ble-lab-b6/test/host/ble_keymap_test.cpp`
