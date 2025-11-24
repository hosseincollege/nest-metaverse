import { Controller, Get, Post, Body, Query, HttpException, HttpStatus } from '@nestjs/common';
import { AppService, WorldState } from './app.service';

/*
=====================================================
 Command Center (Controller)
 Author: Hossein Mahzadi
 
 Purpose:
 Exposes the "Truth Engine" to the outside world.
 It acts as the bridge between the soldiers (users)
 and the strategic core (service).
=====================================================
*/

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  /**
   * 🌐 دریافت وضعیت لحظه‌ای جهان (Battlefield Report)
   * فرانت‌اند این را هر چند ثانیه صدا می‌زند تا بفهمد:
   * - چقدر ظلم باقی مانده؟
   * - چند نفر آزاد شده‌اند؟
   * - آسمان شهر تاریک است یا روشن؟
   */
  @Get('world/status')
  getWorldStatus(): WorldState {
    return this.appService.getWorldState();
  }

  /**
   * ⚔️ انجام عملیات مقاومت (Resistance Action)
   * وقتی کاربر در محیط سه بعدی دکمه‌ای را می‌زند (مثلاً دیوار را می‌شکند یا نور می‌تاباند)
   * این درخواست ارسال می‌شود.
   * 
   * Body Example: { "userId": "user_123", "type": "CLARIFICATION" }
   */
  @Post('resistance/operate')
  performOperation(@Body() body: { userId: string; type: 'CLARIFICATION' | 'COMBAT' | 'SUPPORT' }) {
    
    if (!body.userId || !body.type) {
      throw new HttpException('Identity and Intent are required for resistance.', HttpStatus.BAD_REQUEST);
    }

    // ارسال دستور به موتور پردازش حقیقت
    const result = this.appService.processResistanceAction(body.userId, body.type);
    
    return {
      status: 'Operation Successful',
      meta: result
    };
  }

  /**
   * 🎯 دریافت اطلاعات استراتژیک (Intel)
   * به کاربر می‌گوید الان باید به کدام "زنجیر بردگی" حمله کند.
   * (مثلاً الان وقت مبارزه با "دروغ رسانه‌ای" است یا "مصرف‌گرایی")
   */
  @Get('resistance/intel')
  getStrategicIntel() {
    return this.appService.identifyStrategicTarget();
  }

  /**
   * ☁️ بررسی جو معنوی (Atmosphere)
   * یک API نمادین برای تنظیم نورپردازی و موزیک در فرانت‌اند
   * بر اساس وضعیت ظلم.
   */
  @Get('world/atmosphere')
  getAtmosphere() {
    const state = this.appService.getWorldState();
    
    // اگر ظلم بالاست، جو سنگین و تاریک است
    if (state.tyrannyIndex > 8000) {
      return {
        lighting: 'DARK_RED_FOG',
        sound: 'HEAVY_SILENCE',
        skyColor: '#2a0a0a',
        message: 'The shadow of arrogance is heavy. Rise up.'
      };
    } 
    // اگر مقاومت پیروز شده، جو نورانی است
    else if (state.tyrannyIndex < 3000) {
      return {
        lighting: 'GOLDEN_DAWN',
        sound: 'VICTORY_CHANT',
        skyColor: '#87ceeb',
        message: 'The light of truth is breaking through.'
      };
    }
    // وضعیت جنگی
    else {
      return {
        lighting: 'STORM_GREY',
        sound: 'BATTLE_DRUMS',
        skyColor: '#555555',
        message: 'The battle is ongoing. Do not rest.'
      };
    }
  }
}
