import type { MissionConfig } from '../../common/histoire/MissionConfig.ts';

import { Server as IOServer } from 'socket.io';
import PartieServeur from '../Partie/PartieServeur.ts';

export const MissionPhase = {
	WAVE: 'WAVE',
	BOSS: 'BOSS',
	VICTORY: 'VICTORY',
};
type MissionPhase = (typeof MissionPhase)[keyof typeof MissionPhase];

export default class MissionServeur extends PartieServeur {
	private config: MissionConfig;
	private phase: MissionPhase = MissionPhase.WAVE;
	private phaseStartTime: number = 0;

	// Timers de spawn par type d'ennemi
	private lastSpawnByType: Map<string, number> = new Map();

	constructor(
		io: IOServer,
		roomId: string,
		config: MissionConfig,
		canvas_width: number,
		canvas_height: number
	) {
		super(io, roomId, config.nom, 1, 'Histoire', canvas_width, canvas_height);
		this.config = config;
	}

	override start() {
		this.spawnManager.setAutoRespawn(false);
		this.phase = MissionPhase.WAVE;
		this.phaseStartTime = Date.now();
		this.config.ennemisVague.forEach(e => this.lastSpawnByType.set(e.type, 0));
		super.start();
		console.log(`[Mission ${this.config.id}] Départ — phase WAVE`);
	}

	protected override update() {
		const now = Date.now();

		if (this.phase === MissionPhase.WAVE) {
			this.updateWave(now);
		} else if (this.phase === MissionPhase.BOSS) {
			this.updateBoss(now);
		}

		super.update();
	}

	private updateWave(now: number) {
		const elapsed = now - this.phaseStartTime;

		for (const ec of this.config.ennemisVague) {
			const lastSpawn = this.lastSpawnByType.get(ec.type) ?? 0;
			if (now - lastSpawn < ec.spawnRateMs) continue;

			const ennemisActuels = this.spawnManager
				.getEnnemis()
				.filter(e => e.type === ec.type).length;

			if (ennemisActuels < ec.maxSimultanes) {
				this.spawnManager.spawnEnnemi(ec.type);
				this.lastSpawnByType.set(ec.type, now);
			}
		}
		if (elapsed >= this.config.dureeVagueMs) {
			if (this.config.bossType) {
				this.passerEnPhaseBoss(now);
			} else {
				this.remporterVictoire();
			}
		}
	}

	private updateBoss(now: number) {
		const bossEnVie = this.spawnManager
			.getEnnemis()
			.some(e => e.type === this.config.bossType && e.vie > 0);

		if (!bossEnVie) {
			// Le boss vient d'être tué (ou n'a jamais spawné → edge case)
			const bossSpawne = this.spawnManager
				.getEnnemis()
				.some(e => e.type === this.config.bossType);

			if (bossSpawne || this.phaseStartTime < now - 500) {
				this.remporterVictoire();
			}
		}
	}

	private passerEnPhaseBoss(now: number) {
		console.log(`[Mission ${this.config.id}] Phase BOSS`);
		this.phase = MissionPhase.BOSS;
		this.phaseStartTime = now;

		this.spawnManager.setEnnemis([]);
		if (this.config.bossType) {
			this.spawnManager.spawnEnnemi(this.config.bossType);

			this.io.to(this.roomId).emit('missionPhase', {
				phase: MissionPhase.BOSS,
				bossType: this.config.bossType,
			});
		}
	}

	private remporterVictoire() {
		console.log(`[Mission ${this.config.id}] Victoire !`);
		this.phase = MissionPhase.VICTORY;

		const scoreTotal = Array.from(this.joueurs.values()).reduce(
			(sum, j) => sum + j.score,
			0
		);
		const ennemisTuesTotal = Array.from(this.joueurs.values()).reduce(
			(sum, j) => sum + j.ennemisTues,
			0
		);
		const tempsSurvecu = Math.floor(this.tick / 60);

		this.io.to(this.roomId).emit('gameOver', {
			scoreTotal: scoreTotal,
			tempsTotal: tempsSurvecu,
			ennemisTuesTotal: ennemisTuesTotal,
		});
		this.stop();
	}

	public getPhase(): MissionPhase {
		return this.phase;
	}

	public getMissionId(): number {
		return this.config.id;
	}
}
