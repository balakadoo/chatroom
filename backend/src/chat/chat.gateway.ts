import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RoomsService } from '../rooms/rooms.service';
import { CreateMessageDto } from '../dto/create-message.dto';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000', // React app URL
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private roomsService: RoomsService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinRoom')
  handleJoinRoom(
    @MessageBody() roomId: number,
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`room_${roomId}`);
    console.log(`Client ${client.id} joined room ${roomId}`);
    return { event: 'joinedRoom', data: roomId };
  }

  @SubscribeMessage('leaveRoom')
  handleLeaveRoom(
    @MessageBody() roomId: number,
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(`room_${roomId}`);
    console.log(`Client ${client.id} left room ${roomId}`);
    return { event: 'leftRoom', data: roomId };
  }

  @SubscribeMessage('sendMessage')
  async handleMessage(
    @MessageBody() createMessageDto: CreateMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    try {
      // Save message to database
      const savedMessage = await this.roomsService.saveMessage(createMessageDto);

      // Broadcast to all clients in the room
      this.server.to(`room_${createMessageDto.roomId}`).emit('newMessage', savedMessage);

      return { event: 'messageSent', data: savedMessage };
    } catch (error) {
      return { event: 'error', data: error.message };
    }
  }
}