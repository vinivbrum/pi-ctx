# smart_read — design draft

## Goal
Provide a lean-ctx inspired file-reading tool for Pi that trades off completeness and token efficiency.

## Proposed modes
- auto
- full
- map
- signatures
- diff
- aggressive
- entropy

## Heuristic v1
- Small files -> full
- Medium source files -> signatures
- Large source files -> map
- Previously seen and changed files -> diff
- Repetitive/generated/config-heavy files -> aggressive or entropy

## MVP phases
1. Scaffold tool registration
2. Basic file loading + auto mode selection
3. Snapshot cache for diff mode
4. Better summarizers for map/signatures/aggressive
