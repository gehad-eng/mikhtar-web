# 03b عرض الإمكانات

المسار: **الشاشة والإدخال** · جزء من [مصادر مِخبَر](../../README.md).

## البيئة `03b-showcase`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/03b-showcase -e 03b-showcase                 # compile
uv run pio run -d labs/03b-showcase -e 03b-showcase -t upload -t monitor   # flash + watch
```

## البيئة `03b-showcase-button`

إعداد PlatformIO خاص بهذا المختبر. استخدم الأوامر التالية للبناء والرفع والمراقبة (نفّذها من مجلد `firmware-src`):

```sh
uv run pio run -d labs/03b-showcase -e 03b-showcase-button                 # compile
uv run pio run -d labs/03b-showcase -e 03b-showcase-button -t upload -t monitor   # flash + watch
```

## مكتبات مساعدة

- [`bench`](../../kit/lib/bench/)
