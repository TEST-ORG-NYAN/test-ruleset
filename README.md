# test-ruleset

Dummy project để demo merge gate bằng GitHub Ruleset.

## Merge gate

- Workflow `.github/workflows/merge-gate.yml` chạy job `merge-gate` (`npm test`) trên mọi PR vào `main`.
- Ruleset `main-merge-gate` trên nhánh `main`:
  - Bắt buộc đi qua Pull Request (không push thẳng).
  - Bắt buộc status check `merge-gate` phải pass.
  - Account bypass được phép merge dù check fail.

## Test case

| PR | Nhánh | Kết quả CI | Account thường | Account bypass |
|----|-------|-----------|----------------|----------------|
| Case pass | `case/pass` | pass | merge được | merge được |
| Case fail | `case/fail` | fail | bị chặn | merge được (tick "bypass rules") |

## Chạy local

```bash
npm test
```
