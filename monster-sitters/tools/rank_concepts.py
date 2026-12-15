"""Transparent concept-ranking calculator.

Scores are 1-10 judgements recorded in CONCEPTS below (rationale lives in
docs/CONCEPT_RANKING.md). This script only does the arithmetic and a weight
sensitivity check so the ranking is reproducible:

    python3 tools/rank_concepts.py
"""

CRITERIA = ["demand", "originality", "replay", "feasibility", "retention", "commercial", "growth"]

WEIGHTS = {
    "baseline": {"demand": 20, "originality": 15, "replay": 15, "feasibility": 15, "retention": 15, "commercial": 10, "growth": 10},
    "demand-heavy": {"demand": 35, "originality": 5, "replay": 15, "feasibility": 10, "retention": 15, "commercial": 10, "growth": 10},
    "feasibility-heavy": {"demand": 15, "originality": 10, "replay": 10, "feasibility": 35, "retention": 15, "commercial": 5, "growth": 10},
    "commercial-heavy": {"demand": 20, "originality": 10, "replay": 10, "feasibility": 10, "retention": 20, "commercial": 20, "growth": 10},
}

# name: (demand, originality, replay, feasibility, retention, commercial, growth)
CONCEPTS = {
    "Monster Sitters (co-op monster daycare + collection)": (7, 9, 8, 8, 8, 7, 8),
    "Star catching co-op (rejected: Starfall exists)": (7, 2, 6, 9, 7, 6, 6),
    "Low Tide Rescue (sea-critter rescue)": (7, 4, 6, 8, 7, 6, 6),
    "Wildfire Rangers (co-op firefighting)": (5, 4, 7, 6, 6, 5, 7),
    "Haunted Removals (co-op movers in haunted houses)": (7, 8, 7, 4, 6, 6, 9),
    "Skyline Salvage (airship crew co-op)": (6, 7, 8, 3, 7, 6, 7),
    "Deep Dive Co. (co-op sub extraction roguelite)": (7, 5, 9, 4, 7, 6, 8),
    "Spellbrew Duels (ranked elemental duels)": (8, 5, 8, 5, 7, 8, 6),
    "Tether Climb (tethered-pair obby)": (6, 2, 5, 7, 5, 4, 7),
    "Pocket Planet (idle terraforming)": (7, 6, 6, 7, 6, 7, 4),
    "Glider League (wingsuit racing + ghosts)": (5, 7, 6, 6, 5, 5, 6),
    "Mimic Market (social deduction shop)": (6, 7, 7, 6, 6, 5, 8),
    "Volcano Escape Club (rising lava co-op)": (5, 3, 5, 8, 4, 4, 6),
    "Snow Fort Siege (fort build + snowballs)": (5, 5, 6, 7, 4, 5, 6),
    "Lighthouse Keepers (co-op night defence)": (8, 4, 7, 5, 7, 6, 7),
    "Critter Couriers (fragile delivery co-op)": (6, 7, 6, 5, 5, 5, 8),
    "Dungeon Diner (cook for monsters)": (5, 6, 7, 6, 5, 5, 6),
    "Storm Chasers (co-op tornado science)": (5, 3, 7, 4, 6, 5, 7),
    "Rhythm Run (beat-synced obby)": (5, 6, 6, 5, 5, 5, 6),
    "Bounce Brawl (knockback arena)": (7, 3, 6, 7, 5, 6, 7),
    "Kite Kingdom (kite collection sim)": (4, 8, 5, 7, 5, 5, 4),
    "Echo Heist (time-loop co-op heist)": (6, 9, 8, 2, 6, 6, 8),
    "Garden Golems (grow and battle plant golems)": (7, 6, 7, 5, 7, 7, 6),
    "Museum Night Shift (co-op guard horror)": (7, 3, 6, 6, 6, 5, 7),
}


def score(values, weights):
    total = sum(weights[c] for c in CRITERIA)
    return sum(v * weights[c] for v, c in zip(values, CRITERIA)) / total


def main():
    for wname, weights in WEIGHTS.items():
        ranked = sorted(CONCEPTS.items(), key=lambda kv: -score(kv[1], weights))
        print(f"\n## Weighting: {wname}  {weights}")
        print("| Rank | Concept | " + " | ".join(c.capitalize() for c in CRITERIA) + " | Weighted |")
        print("|---|---|" + "---|" * len(CRITERIA) + "---|")
        for i, (name, vals) in enumerate(ranked, 1):
            cells = " | ".join(str(v) for v in vals)
            print(f"| {i} | {name} | {cells} | **{score(vals, weights):.2f}** |")


if __name__ == "__main__":
    main()
