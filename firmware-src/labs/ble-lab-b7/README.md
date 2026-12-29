# B7 موسيقى

المسار: **Bluetooth LE** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `ble-lab-b7`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/ble-lab-b7 -e ble-lab-b7                 # compile
uv run pio run -d labs/ble-lab-b7 -e ble-lab-b7 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`ble-kit`](../../kit/lib/ble-kit/)

## تطبيق مصاحب

- [`apps/ble-app`](../../apps/ble-app/README.md)
