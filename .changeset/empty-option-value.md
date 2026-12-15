---
"purrlucent": patch
---

Preserve explicit empty values in `pl-select` change events and form submissions. Only options that omit `value` fall back to their label. An empty value still fails required validation.
