import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Socket, Server } from 'socket.io';
import { AppService } from './app.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class EventsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('ResistanceGateway');

  constructor(private readonly appService: AppService) {}

  afterInit(server: Server) {
    this.logger.log('📡 Socket Gateway Initialized: The frequency of truth is open.');
  }

  handleConnection(client: Socket) {
    this.logger.log(`➕ New Soldier Connected: ${client.id}`);
    // به محض اتصال، وضعیت فعلی جهان را برایش بفرست
    client.emit('worldState', this.appService.getWorldState());
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`➖ Soldier Disconnected: ${client.id}`);
  }

  /**
   * دریافت پیام حمله از فرانت‌اند
   * Front-end sends: socket.emit('attack', { type: 'COMBAT' })
   */
  @SubscribeMessage('attack')
  handleAttack(client: Socket, payload: { type: string }): void {
    this.logger.log(`⚔️ Attack Signal Received from ${client.id}`);

    // 1. پردازش در سرویس اصلی
    const actionType = (payload.type === 'CLARIFICATION' || payload.type === 'SUPPORT') 
      ? payload.type 
      : 'COMBAT';
      
    const result = this.appService.processResistanceAction(client.id, actionType);

    // 2. مخابره نتیجه به همه (Broadcast)
    // همه کلاینت‌ها باید بفهمند دیوار لرزید یا نور آمد
    this.server.emit('attackResult', {
      userId: client.id,
      impact: result,
      newWorldState: this.appService.getWorldState() // وضعیت جدید جهان برای آپدیت گرافیک
    });
  }
}
