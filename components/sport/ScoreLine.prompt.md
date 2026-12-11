A matchday score / fixture row: two teams flanking the score (or kickoff time), with an optional status. Red left-edge accent; mono numerals.

```jsx
<ScoreLine home="JIPPO" away="PK-35" homeScore={2} awayScore={1} live status="78'" />
<ScoreLine home="JIPPO" away="KuPS" kickoff="KE 19.6. 18:30" />
```

Omit `homeScore`/`awayScore` for upcoming fixtures (shows `kickoff`). `live` adds a red pulsing dot. `dark` (default true) for scoreboards; set `dark={false}` on light surfaces.
