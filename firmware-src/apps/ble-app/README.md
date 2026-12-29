# راديو المختبر (ble-app)

تطبيق React صغير لمختبرات Bluetooth LE. يتحدث مع اللوحة **مباشرةً عبر Bluetooth** باستخدام Web Bluetooth: بلا Wi‑Fi، وبلا خادم، وبلا وكيل. Vite يقدم الصفحة فقط.

```mermaid
flowchart LR
  App["ble-app في المتصفح<br/>(عميل GATT)"] -- "requestDevice ← connect<br/>read · write · subscribe" --> Board["ESP32-S3 يشغّل B3–B7<br/>(خادم GATT)"]
  Board -- "الإشعارات<br/>(الزر، الحرارة، المستشعرات، السرعة، MIDI)" --> App
```

## التبويبات

| التبويب | يعمل مع | ما يفعله |
| --- | --- | --- |
| Connect | أي مختبر B3–B7، وأي جهاز BLE‑MIDI | منتقي أجهزة المتصفح، ومستكشف GATT حي (الخدمات، الخصائص، الخصائص المتاحة) وكل عملية بايتًا ببايت |
| Control | B3، B4، B5 | عجلة الألوان ← المصباح (`ba5e0001`)، رسالة ← الشاشة (`ba5e0002`، 40 بايت UTF‑8)، إشعارات الزر (`ba5e0003`)، مخطط الحرارة (`ba5e0004`) |
| Sketch | B5 | ارسم بإصبعك أو بالفأرة؛ تنتقل الخطوط إلى Canvas (`ba5e0010`) كعمليات كتابة بلا استجابة، وتظهر في عرض الرسم على اللوحة |
| Live | B5 | المستشعرات (`ba5e0011`) كل 200 مللي ثانية: الحرارة، اللمس على GPIO 1، الذاكرة المتاحة، RSSI للوصلة |
| Speed | B5 | اختبار السرعة (`ba5e0012`) وأدوات الوصلة (`ba5e0013`: الفاصل السريع/البطيء، 2M PHY، الحزم الطويلة) |
| Music | B7، وأي آلة BLE‑MIDI | بيانو يرسل نوتات BLE‑MIDI، ومُركّب WebAudio يعزف نوتات اللوحة، ولافتة بيانو. مفاتيح الحاسوب A W S E D F T G Y H U J K تعمل أيضًا |

الشريط أسفل الترويسة يعرض كل عملية عبر الهواء، بألوان اللوحة: أزرق للكتابة write، وبنفسجي للإشعار notify، وأخضر مزرق للقراءة read، وكهرماني للاشتراك subscribe، ومرجاني للمشاكل trouble.

## تشغيله

```bash
cd firmware-src/apps/ble-app
pnpm install
pnpm dev                 # http://localhost:5177
```

يحتاج Web Bluetooth إلى **صفحة آمنة** و**متصفح Chromium**:

- **الكمبيوتر (macOS أو Windows أو Linux)**: Chrome أو Edge على `http://localhost:5177` (localhost يُعدّ آمنًا). في المرة الأولى قد يطلب macOS السماح لـ Chrome باستخدام Bluetooth (System Settings ← Privacy & Security ← Bluetooth).
- **Android**: يحتاج الهاتف إلى https. شغّل `pnpm tunnel` في نافذة طرفية ثانية (cloudflared بلا حساب) وافتح عنوان `https://…trycloudflare.com` المطبوع في Chrome. مع تشغيل Bluetooth؛ وقد يطلب Android أيضًا تشغيل الموقع (Location) للمسح.
- **iPhone / iPad**: Safari لا يدعم Web Bluetooth. ثبّت متصفح **Bluefy** المجاني وافتح عنوان النفق الآمن فيه.
- Firefox وSafari يعرضان شاشة تشرح ذلك بالضبط.

`pnpm build` ثم `pnpm preview` يقدمان التطبيق المبني على المنفذ نفسه. و`pnpm test` يتحقق من مُرمِّزات البايتات (بروتوكول الرسم، BLE‑MIDI، المستشعرات، السرعة) مقابل الصيغ الموثقة في البرنامج الثابت.

## الصيغ

صيغ البايتات موثقة بجوار البرنامج الثابت الذي يقرأها:
`labs/ble-lab-b5/src/canvas_protocol.h` (الرسم)، و`labs/ble-lab-b5/src/extras.h` (المستشعرات، السرعة، الوصلة)، و`kit/lib/ble-kit/src/bench_service.h` (المصباح، الرسالة، الزر، الحرارة).
