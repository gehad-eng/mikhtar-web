# B3 اتصل وتحدث

المسار: **Bluetooth LE** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `ble-lab-b3`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/ble-lab-b3 -e ble-lab-b3                 # compile
uv run pio run -d labs/ble-lab-b3 -e ble-lab-b3 -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`ble-kit`](../../kit/lib/ble-kit/)
