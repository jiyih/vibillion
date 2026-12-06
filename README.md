# Vibillion

Vibillion is a browser game for reviewing SI 212. Each dive draws seven random prompts from a 40-question bank, with 25 seconds per prompt. Each prompt accepts five answers per rarity tier, and higher-scoring answers send the player deeper.

Open the site through a static web server. For local play, run `python3 -m http.server 8000` from the repository root and open http://localhost:8000.

## Final project rounds

- **Dive Review.** Finish a timed dive and expand any prompt in **Review this dive** to see your result and the accepted answers at each rarity tier.
- **Topic Practice.** Skip a prompt or let its timer expire, then finish the dive. In **Practice missed topics**, choose a topic or practice all misses. Retry answers or reveal an example without changing your dive score.
