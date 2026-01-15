import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from '../dto/create-room.dto';
import { CreateMessageDto } from '../dto/create-message.dto';

@Controller('rooms')
@ApiTags('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new room', description: 'Creates a new chat room' })
  @ApiBody({ type: CreateRoomDto })
  @ApiResponse({ status: 201, description: 'Room created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  createRoom(@Body() createRoomDto: CreateRoomDto) {
    return this.roomsService.createRoom(createRoomDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rooms', description: 'Retrieves a list of all available chat rooms' })
  @ApiResponse({ status: 200, description: 'List of rooms' })
  getAllRooms() {
    return this.roomsService.getAllRooms();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get room by ID', description: 'Retrieves a specific room by its ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'The room ID' })
  @ApiResponse({ status: 200, description: 'Room found' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  getRoomById(@Param('id', ParseIntPipe) id: number) {
    return this.roomsService.getRoomById(id);
  }

  @Post('messages')
  @ApiOperation({ summary: 'Save a message', description: 'Saves a new message to a room' })
  @ApiBody({ type: CreateMessageDto })
  @ApiResponse({ status: 201, description: 'Message saved successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  saveMessage(@Body() createMessageDto: CreateMessageDto) {
    return this.roomsService.saveMessage(createMessageDto);
  }

  @Get(':id/messages')
  @ApiOperation({ summary: 'Get messages by room', description: 'Retrieves all messages in a specific room' })
  @ApiParam({ name: 'id', type: 'number', description: 'The room ID' })
  @ApiResponse({ status: 200, description: 'List of messages' })
  @ApiResponse({ status: 404, description: 'Room not found' })
  getMessagesByRoom(@Param('id', ParseIntPipe) id: number) {
    return this.roomsService.getMessagesByRoom(id);
  }
}