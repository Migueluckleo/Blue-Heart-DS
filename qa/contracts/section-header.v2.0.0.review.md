# QA documental · Section Header v2.0.0

2026-12-22 · SECTION-HEADER-001 · PASS · DELEGATED_FOR_BUILD.

| Control | Resultado | Evidencia |
|---|---|---|
| Fuente leída y conservada | PASS | [12 configuraciones](../../sources/figma-snapshots/section-header-2026-12-22/selection.json) y [maestro anterior](../../sources/figma-snapshots/section-header-2026-12-22/master-before.json) |
| Un componente sin variantes | PASS | EXPLICIT del usuario; 12 configuraciones expresadas con diez booleanas |
| P-SLOTS | PASS | REQUIRED en Status, General actions e Inputs; las demás partes justifican otro mecanismo |
| Tokens propios | PASS | Los roles `body/*` de la fuente pasan a `section-header/*` con el mismo semántico |
| Diferencias de la fuente | PASS | Rejilla frente a Auto Layout en Inputs: mismo resultado; rige Auto Layout por el límite de los Slots |
| Migración | PASS | Tabla v1 → v2 en el [contrato](../../specs/components/section-header.contract.v2.0.0.md#9-migración-desde-v100) |

Observación resuelta el 2026-12-22: el usuario confirmó la regla única de 32 px. El componente pasa a padding superior 0 y App Shell conserva su inset. Ver SH-SPACE-01.
