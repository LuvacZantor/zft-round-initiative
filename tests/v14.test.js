import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setup } from "./helpers.js";
import { HistoryStore } from "../scripts/store.js";
import { RoundService } from "../scripts/service.js";
import { ID } from "../scripts/constants.js";

test("V14 candidate can be enabled for the recorded Core and D&D5e lab versions", async () => {
  const manifest = JSON.parse(await readFile(new URL("../module.json", import.meta.url)));
  const parts = value => value.split(".").map(Number);
  const compare = (a, b) => {
    const x = parts(a), y = parts(b);
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
      const delta = (x[i] ?? 0) - (y[i] ?? 0);
      if (delta) return Math.sign(delta);
    }
    return 0;
  };
  const supports = (range, target) => compare(target, range.minimum) >= 0 && compare(target, range.maximum) <= 0;
  assert(supports(manifest.compatibility, "14.371"));
  assert(supports(manifest.compatibility, "14.371.0"));
  assert(!supports(manifest.compatibility, "13.351"));
  assert(!supports(manifest.compatibility, "15.0"));
  assert(supports(manifest.relationships.systems[0].compatibility, "6.1.1"));
  assert.equal(manifest.compatibility.verified, undefined);
});

test("snapshot and restoration work through the configured V14 journal class with no legacy global", async () => {
  const { combat } = setup();
  delete globalThis.JournalEntry;
  const store = new HistoryStore();
  const service = new RoundService(store, { confirm: async () => true });
  await service.begin(combat.id);
  const journalId = game.journal[0].id;
  const snapshot = structuredClone(store.read(combat).rounds[1]);
  combat.combatants.get("b").initiative = 99;
  await service.restore(combat.id);
  assert.equal(combat.combatants.get("b").initiative, 16);
  assert.deepEqual(store.read(combat).rounds[1], snapshot);
  assert.equal(game.journal[0].id, journalId);
  assert.equal(game.journal[0].ownership.player, 0);
  assert.equal(combat.round, 1);
});

test("two-round workflow retains Combat Log names and independent private initiative records", async () => {
  const { combat } = setup();
  const values = { [combat.id]: { name: "Combat Log Encounter", sceneId: "scene-a", archived: false } };
  game.modules = { get: id => id === "zft-combat-log" ? { active: true } : undefined };
  const get = game.settings.get;
  game.settings.get = (id, key) => id === "zft-combat-log" && key === "combatNames" ? values : get(id, key);
  const store = new HistoryStore();
  const service = new RoundService(store, { confirm: async () => true });
  await service.begin(combat.id);
  const first = structuredClone(store.read(combat).rounds[1]);
  combat.round = 2;
  await service.prepare(combat.id);
  combat.combatants.get("a").initiative = 30;
  await service.begin(combat.id);
  values[combat.id].name = "Renamed in Combat Log";
  assert.equal(store.all()[0].name, "Renamed in Combat Log");
  assert.deepEqual(store.read(combat).rounds[1], first);
  assert.equal(store.read(combat).rounds[2].round, 2);
  assert.equal(combat.round, 2);
  assert.equal(game.journal.length, 1);
  assert.equal(game.journal[0].flags[ID].record.combatId, combat.id);
  assert.deepEqual(values, { [combat.id]: { name: "Renamed in Combat Log", sceneId: "scene-a", archived: false } });
  assert(combat.writes.every(write => write.kind !== "combat" || !Object.hasOwn(write.changes, "round")));
});
