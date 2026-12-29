# بوابة الذكاء الاصطناعي للمختبر (LiteLLM)

عرّاف المختبر على ESP32 (المختبر W3، `wifi-lab-w3`) لا يتصل مطلقًا بمزوّد ذكاء اصطناعي مباشرةً. يرسل طلبًا واحدًا بنمط OpenAI (`POST /v1/chat/completions` مع استدعاء دالة إجباري) إلى هذه البوابة، و[LiteLLM](https://docs.litellm.ai) يمرّره إلى المزوّد والنموذج اللذين يطابقهما الاسم.

```mermaid
flowchart LR
  Board["ESP32 wifi-lab-w3<br/>model: oracle"] -->|"طلب بنمط OpenAI<br/>Bearer LITELLM_MASTER_KEY"| GW["بوابة LiteLLM :4000<br/>config.yaml: الاسم ← المزوّد/النموذج<br/>.env: مفاتيح المزوّدين"]
  GW -->|"oracle → anthropic/claude-opus-5-5"| A["Anthropic"]
  GW -.->|"oracle-openai → openai/…"| O["OpenAI"]
  GW -.->|"oracle-gemini → gemini/…"| G["Google"]
  GW -.->|"oracle-local → ollama_chat/…"| L["Ollama على جهازك"]
```

لماذا بوابة؟

- **أي مزوّد بلا إعادة رفع.** أضف مزوّدًا في `config.yaml`، ثم على اللوحة: `ai model <name>`.
- **مفاتيح المزوّدين تبقى على جهازك** (`.env`)، ولا تصل إلى الشريحة أبدًا. اللوحة تعرف مفتاح البوابة فقط.
- **صيغة واحدة للوحة.** يترجم LiteLLM الطلب بنمط OpenAI، بما في ذلك استدعاء الدالة الإجباري، إلى واجهة كل مزوّد الخاصة.

## تشغيلها

```sh
cd firmware-src/apps/ai-gateway
cp .env.example .env          # LITELLM_MASTER_KEY (يبدأ بـ sk-) + مفاتيح المزوّدين الذين تستخدمهم
uv sync                       # يثبّت litellm[proxy] بالإصدار المحدد داخل .venv
uv run --env-file .env litellm --config config.yaml --port 4000
```

ثم على اللوحة (المراقب التسلسلي)، مع عنوان IP لجهازك (`ipconfig getifaddr en0` على macOS):

```text
ai url http://192.168.178.31:4000
ai key sk-mikhtar-...            (قيمة LITELLM_MASTER_KEY)
ai model oracle                (أو oracle-fast، أو أي model_name من config.yaml)
```

تحقق منها من جهازك أولًا:

```sh
curl -s http://localhost:4000/v1/models -H "Authorization: Bearer $LITELLM_MASTER_KEY"
```

## ملاحظات

- **الأدوات.** العرّاف يحتاج استدعاء الدوال (function calling). معظم النماذج المستضافة الحالية تدعمه؛ ولمعرفة النماذج المحلية اختر واحدًا يدعمه.
- **الشبكة.** على Wi‑Fi المنزلية تتحدث اللوحة مع البوابة عبر `http` عادي، لذا يعبر مفتاح البوابة شبكتك بلا تشفير. للوصول إلى البوابة من أي مكان، ضعها خلف نفق أو خادم مستضاف بـ`https` (كما في W2 variation 2) واستخدم `ai url https://…`.
- **التكلفة.** ضع حدًّا شهريًا للإنفاق لدى كل مزوّد. اللوحة تسأل مرة كل 10 ثوانٍ كحد أقصى ولا تسأل من تلقاء نفسها.
- **الإصدار.** `litellm[proxy]==1.101.2` مثبّت على إصدار عمره أسبوعان على الأقل، لأن إصدارات LiteLLM ضارة نُشرت على PyPI في 2026. ويحفظ `uv.lock` بصمة (hash) كل ملف.
