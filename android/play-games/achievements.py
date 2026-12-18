#!/usr/bin/env python3
"""The Play Games achievements for Eat In, and the Play Console import zip.

    node render.js icons             # draws icons/<key>.png, 512x512
    python3 achievements.py icons    # writes eatin-achievements.zip

Upload the zip in Play Console > Play Games Services > Achievements >
Import achievements. The key is what the game uses (ACHIEVEMENTS and STEPPED
in ../../index.html); Play Console makes it from the name, so keep the two
matching. Names and descriptions may not contain commas.
"""
import pathlib, sys, zipfile

# key, name, description, steps (0 = standard), points
ACHIEVEMENTS = [
    ('first_round', 'First round', 'Finish your first round.', 0, 5),
    ('winner', 'Winner', 'Win a round.', 0, 10),
    ('last_hole_standing', 'Last hole standing', 'Win a Battle.', 0, 30),
    ('spotless', 'Spotless', 'Finish a Clean-up.', 0, 30),
    ('black_hole', 'Black hole', 'Grow 20 m wide.', 0, 25),
    ('supermassive', 'Supermassive', 'Grow 40 m wide.', 0, 60),
    ('high_score', 'High score', 'Score 10000 points in one round.', 0, 50),
    ('combo_master', 'Combo master', 'Reach a 40 combo.', 0, 40),
    ('sightseer', 'Sightseer', 'Swallow a landmark.', 0, 30),
    ('golden_snack', 'Golden snack', 'Swallow a golden object.', 0, 20),
    ('rival_eater', 'Rival eater', 'Swallow a rival hole.', 0, 20),
    ('world_tour', 'World tour', 'Play on every map.', 0, 40),
    ('new_look', 'New look', 'Buy a skin.', 0, 15),
    ('solid_gold', 'Solid gold', 'Buy the Solid gold skin.', 0, 75),
    ('collector', 'Collector', 'Fill your whole collection book.', 0, 100),
    ('regular', 'Regular', 'Play 50 rounds.', 50, 50),
    ('bottomless', 'Bottomless', 'Swallow 10000 things.', 10000, 75),
    ('challenger', 'Challenger', 'Finish 30 daily challenges.', 30, 60),
    ('on_a_roll', 'On a roll', 'Play 7 days in a row.', 0, 50),
    ('devoted', 'Devoted', 'Play 30 days in a row.', 0, 100),
    ('weekly_winner', 'Weekly winner', 'Finish a weekly event goal.', 0, 40),
]

def check():
    assert sum(a[4] for a in ACHIEVEMENTS) <= 1000, 'Play Games allows 1000 points in total'
    for key, name, desc, steps, pts in ACHIEVEMENTS:
        assert ',' not in name + desc, name
        assert pts % 5 == 0 and 5 <= pts <= 200, name
        assert name.lower().replace(' ', '_').replace('-', '_') == key, name

if __name__ == '__main__':
    check()
    icons = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'icons')
    meta = '\n'.join(f'{n},{d},{"True" if s else "False"},{s or ""},Revealed,{p},{i + 1}'
                     for i, (k, n, d, s, p) in enumerate(ACHIEVEMENTS)) + '\n'
    maps = '\n'.join(f'{n},{k}.png' for k, n, *_ in ACHIEVEMENTS) + '\n'
    with zipfile.ZipFile('eatin-achievements.zip', 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('AchievementsMetadata.csv', meta)
        z.writestr('AchievementsIconMappings.csv', maps)
        for k, *_ in ACHIEVEMENTS:
            z.write(icons / f'{k}.png', f'{k}.png')
    print(f'wrote eatin-achievements.zip: {len(ACHIEVEMENTS)} achievements, '
          f'{sum(a[4] for a in ACHIEVEMENTS)} points')
