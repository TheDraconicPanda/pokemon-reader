const test = require('node:test');
const assert = require('node:assert/strict');
const { webcrypto } = require('node:crypto');
globalThis.crypto ||= webcrypto;

test('Platinum planner defaults validate independently from SoulSilver', async () => {
  const { defaultGoals, newPlanner, validatePlanner, moveId } = await import('../js/planner-model.js');
  const goals = defaultGoals('platinum');
  assert.deepEqual(goals.team.map(member => member.name), [
    'Empoleon', 'Staraptor', 'Roserade', 'Garchomp', 'Magmortar', 'Electivire'
  ]);
  assert.equal(goals.team[0].speciesId, 395);
  assert.equal(goals.team[0].moveIds[0], moveId('Surf', 'platinum'));
  assert.equal(goals.team[0].moveIds[3], null);
  assert.equal(goals.team[4].family.includes(240), true);
  assert.equal(goals.team[5].family.includes(239), true);
  const plan = newPlanner('Platinum campaign', 'platinum-profile', goals, undefined, 'platinum');
  assert.equal(plan.gameId, 'platinum');
  assert.equal(validatePlanner(plan), plan);
});

test('SoulSilver defaults remain unchanged and game-specific', async () => {
  const { defaultGoals, newPlanner, validatePlanner } = await import('../js/planner-model.js');
  const goals = defaultGoals('soulsilver');
  assert.deepEqual(goals.team.map(member => member.name), [
    'Kingdra', 'Typhlosion', 'Machamp', 'Dragonite', 'Ampharos', 'Gengar'
  ]);
  const plan = newPlanner('SoulSilver / Mando', null, goals);
  assert.equal(plan.gameId, 'soulsilver');
  assert.equal(validatePlanner(plan), plan);
});
