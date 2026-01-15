import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from '../entities/room.entity';
import { Message } from '../entities/message.entity';
import { CreateRoomDto } from '../dto/create-room.dto';
import { CreateMessageDto } from '../dto/create-message.dto';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(Room)
    private roomRepository: Repository<Room>,
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}

  async createRoom(createRoomDto: CreateRoomDto): Promise<Room> {
    const existing = await this.roomRepository.findOne({
      where: { name: createRoomDto.name },
    });

    if (existing) {
      throw new ConflictException('Room with this name already exists');
    }

    const room = this.roomRepository.create(createRoomDto);
    return this.roomRepository.save(room);
  }

  async getAllRooms(): Promise<Room[]> {
    return this.roomRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getRoomById(id: number): Promise<Room> {
    const room = await this.roomRepository.findOne({ where: { id } });
    if (!room) {
      throw new NotFoundException('Room not found');
    }
    return room;
  }

  async saveMessage(createMessageDto: CreateMessageDto): Promise<Message> {
    const room = await this.getRoomById(createMessageDto.roomId);
    
    const message = this.messageRepository.create({
      ...createMessageDto,
      room,
    });

    return this.messageRepository.save(message);
  }

  async getMessagesByRoom(roomId: number): Promise<Message[]> {
    await this.getRoomById(roomId); // Verify room exists
    
    return this.messageRepository.find({
      where: { roomId },
      order: { createdAt: 'ASC' },
    });
  }
}