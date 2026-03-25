import test, { describe } from 'node:test';
import assert from 'node:assert';
import MissionServeur, { MissionPhase } from './MissionServer';
import { MISSIONS } from '../../common/histoire/MissionConfig';
import { Server as IOServer } from 'socket.io';

describe('MissionServeur — initialisation', () => {
	const io = new IOServer();
	const mission = new MissionServeur(io, 'test_id', MISSIONS[1], 10, 10);

	test('getPhase() retourne WAVE avant start()', () => {
		assert.strictEqual(mission.getPhase(), MissionPhase.WAVE)
	});

    test('getMissionId() retourne l\'id de la config', () => {
        assert.strictEqual(mission.getMissionId(), 1);
    });
});
