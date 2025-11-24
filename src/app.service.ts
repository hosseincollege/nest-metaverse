import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';

export enum SoulStatus {
  ENSLAVED = 'ENSLAVED',
  AWAKENING = 'AWAKENING',
  LIBERATED = 'LIBERATED',
  RESISTANT = 'RESISTANT'
}

// 🛠️ تغییر مهم: تبدیل interface به class برای رفع ارور کامپایلر
export class WorldState {
  tyrannyIndex: number;
  globalAwareness: number;
  enslavedSouls: number;
  liberatedSouls: number;
  activeFronts: string[];
}

@Injectable()
export class AppService {
    // ... بقیه کدهای سرویس که قبلاً دادم بدون تغییر باقی می‌ماند ...
    // فقط مطمئن شوید محتوای کلاس AppService که در پاسخ قبلی دادم اینجا هست.
    // برای اطمینان، اگر کد کامل را می‌خواهید بگویید تا دوباره بفرستم، 
    // اما تغییر فقط در کلمه interface به class است.
  private readonly logger = new Logger(AppService.name);
  
  // وضعیت لحظه‌ای جهان (State of the World)
  private worldState: WorldState = {
    tyrannyIndex: 5000,        // شروع با ظلم زیاد
    globalAwareness: 100,      // آگاهی کم
    enslavedSouls: 8000000,    // اکثریت در بند رسانه و زر و زور
    liberatedSouls: 313,       // هسته اولیه مقاومت
    activeFronts: ['Soft War', 'Economic Siege', 'Cognitive War']
  };

  private enslavementChains = [
    { id: 1, name: "Consumerism", power: 80, type: "Economic" }, 
    { id: 2, name: "Media Lies", power: 95, type: "Cultural" },  
    { id: 3, name: "Fear of Power", power: 70, type: "Psychological" } 
  ];

  getWorldState(): WorldState {
    return this.worldState;
  }

  processResistanceAction(userId: string, actionType: 'CLARIFICATION' | 'COMBAT' | 'SUPPORT') {
    let impact = 0;
    switch (actionType) {
      case 'CLARIFICATION': impact = 50 * (this.worldState.globalAwareness / 1000); break;
      case 'COMBAT': impact = 30; break;
      case 'SUPPORT': impact = 20; break;
    }

    this.worldState.tyrannyIndex -= impact;
    this.worldState.globalAwareness += (impact / 2);

    const freedSouls = Math.floor(impact * 10);
    this.worldState.enslavedSouls -= freedSouls;
    this.worldState.liberatedSouls += freedSouls;

    this.logger.log(`✊ ACTION: ${userId} performed ${actionType}. Impact: ${impact.toFixed(2)}`);

    return {
      success: true,
      message: "Resistance impact recorded.",
      liberated_count: freedSouls,
      current_tyranny: this.worldState.tyrannyIndex
    };
  }

  @Cron(CronExpression.EVERY_10_SECONDS)
  simulateOppressionGrowth() {
    const oppressionGrowth = Math.floor(Math.random() * 150) + 50;
    this.worldState.tyrannyIndex += oppressionGrowth;
    this.worldState.globalAwareness = Math.max(0, this.worldState.globalAwareness - 5);

    const recaptured = Math.floor(oppressionGrowth / 5);
    if (this.worldState.liberatedSouls > 313) { 
        this.worldState.liberatedSouls -= recaptured;
        this.worldState.enslavedSouls += recaptured;
    }
    // this.logger.warn(`⚠️ ENEMY ADVANCE: Tyranny increased.`);
  }

  identifyStrategicTarget() {
    const target = this.enslavementChains.reduce((prev, current) => (prev.power > current.power) ? prev : current);
    return {
      targetName: target.name,
      targetType: target.type,
      guidance: `Concentrate attacks on ${target.name}.`
    };
  }
}
