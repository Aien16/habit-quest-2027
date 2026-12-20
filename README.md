# Habit Quest 2027

A game-style habit tracker that runs entirely in your browser. Complete small daily quests to earn XP, level up, unlock gear for your hero, and fight a boss that represents laziness, procrastination and weight.

## Features

- **Quests with automatic XP.** Physical tasks use MET values from the Compendium of Physical Activities (XP = MET × minutes). Studying, programming and creating earn a flat rate per focused minute.
- **Levels, titles and gear.** 48 levels, 12 ranks, and one gear drop per level (8 slots, 6 tiers) shown on a black hero sprite.
- **Character stats.** Strength, Intellect, Vitality, Discipline and Craft, each with perks at levels 5, 10 and 20.
- **Boss battle.** Sloth Armor (damaged by habits, with four phases, crits and a Last Stand) plus Weight HP (damaged only by real weigh-ins).
- **Streaks and bonus quests.** Key pillars (Code, Exercise, Clip), streak multipliers, daily and weekly bonus quests, and gentle penalties for missed days.
- **Gold and shop.** Spend gold on Streak Freezes, Rest Day Passes and your own real-life rewards. Spending never lowers XP or level.
- **Trackers.** Calories, weight chart and a 2027 month heatmap.
- **Smooth, quiet UI.** Motion uses only transform and opacity, and respects the reduced-motion setting.

## Run it

Open `index.html` in a browser, or host the folder with GitHub Pages (Settings, Pages, deploy from the `main` branch, root folder).

## Your data

Everything is saved in your browser's local storage on that device and site address. Nothing is sent anywhere. Clearing site data erases it, and a different address (for example, a new GitHub Pages link) starts empty. Use **Profile, Backup** to copy a backup code and restore it elsewhere.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | All styling and animation |
| `app.js` | All app logic |

## Customize

In `app.js`: `DEF` holds the starting quests, `EX` holds the XP rules for different activities, `TITLES`/`RANKS` hold the level names, `GN` holds the gear names, and `PIL` defines the key pillars.

## Notes

The weight tracker is a personal log, not medical advice.
