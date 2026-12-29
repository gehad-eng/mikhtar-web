# W2 التحكم من الهاتف

المسار: **Wi‑Fi** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `wifi-lab-w2`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/wifi-lab-w2 -e wifi-lab-w2                 # compile
uv run pio run -d labs/wifi-lab-w2 -e wifi-lab-w2 -t upload -t monitor   # flash + watch
```

## البيئة `wifi-lab-w2-remote`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/wifi-lab-w2 -e wifi-lab-w2-remote                 # compile
uv run pio run -d labs/wifi-lab-w2 -e wifi-lab-w2-remote -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
- [`wifi-kit`](../../kit/lib/wifi-kit/)

## تطبيق مصاحب

- [`apps/dashboard`](../../apps/dashboard/README.md)
