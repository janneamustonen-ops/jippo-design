Compact uppercase status marker. Use for LIVE indicators, win/draw/loss results, counts, and short labels.

```jsx
<Badge tone="live" dot>Live</Badge>
<Badge tone="win">Voitto</Badge>
<Badge tone="dark">Kausi 2025</Badge>
```

Tones: `red` (default), `dark`, `win`/`draw`/`loss` (result colors), `live` (red + pulsing dot), `silver`, `outline`. Add `dot` for a leading status dot; it pulses only when `tone="live"`.
