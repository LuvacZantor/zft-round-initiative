import test from "node:test";
import assert from "node:assert/strict";
import { setup } from "./helpers.js";
import { HistoryStore } from "../scripts/store.js";
import { RoundService } from "../scripts/service.js";

function quietEnvironment() {
  const env = setup();
  const create = game.journal.documentClass.create;
  const calls = [];
  let opened = 0;
  game.journal.documentClass = {
    async create(data, options = {}) {
      calls.push({ data: structuredClone(data), options: structuredClone(options) });
      // Monk's openJournalEntry accepts a creation request unless render is
      // explicitly false. Core separately observes the renderSheet option.
      if (options.render !== false || options.renderSheet === true) opened++;
      return create(data, options);
    }
  };
  const store = new HistoryStore();
  const service = new RoundService(store, { confirm: async () => true });
  return { ...env, store, service, calls, opens: () => opened };
}

test("Request Initiative in Round 2 creates private history without opening any journal", async () => {
  const { combat, service, store, calls, opens } = quietEnvironment();
  combat.round = 2;
  await service.prepare(combat.id);
  assert.equal(calls.length, 1);
  assert.equal(opens(), 0);
  assert.equal(calls[0].options.render, false);
  assert.equal(calls[0].options.renderSheet, false);
  assert.equal(calls[0].options.noHook, undefined);
  assert.equal(calls[0].data.ownership.default, 0);
  assert.equal(calls[0].data.ownership.player, 0);
  assert.equal(store.read(combat).state.round, 2);
  assert.equal(store.read(combat).state.phase, "collecting");
});

test("quiet creation still protects and restores subsequent rounds in the same private journal", async () => {
  const { combat, service, store, calls, opens } = quietEnvironment();
  await service.begin(combat.id);
  const first = structuredClone(store.read(combat).rounds[1]);
  const id = game.journal[0].id;
  combat.round = 2;
  await service.prepare(combat.id);
  combat.combatants.get("a").initiative = 25;
  await service.begin(combat.id);
  combat.combatants.get("a").initiative = 1;
  await service.restore(combat.id);
  assert.equal(opens(), 0);
  assert.equal(calls.length, 1);
  assert.equal(game.journal.length, 1);
  assert.equal(game.journal[0].id, id);
  assert.deepEqual(store.read(combat).rounds[1], first);
  assert.equal(combat.combatants.get("a").initiative, 25);
  assert.equal(store.read(combat).rounds[2].round, 2);
});
