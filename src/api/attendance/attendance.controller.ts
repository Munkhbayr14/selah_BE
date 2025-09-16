import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) { }

  @Post()
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        userId: { type: 'number' },
        latitude: { type: 'number', format: 'double', },
        longitude: { type: 'number', format: 'double', },
      },
    },
  })
  create(@Body() createAttendanceDto: CreateAttendanceDto) {
    const targetLat = 47.9207394;
    const targetLon = 106.9702453;
    return this.attendanceService.create(createAttendanceDto, targetLat, targetLon);
  }

  @Get()
  findAll() {
    return this.attendanceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.attendanceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAttendanceDto: UpdateAttendanceDto) {
    return this.attendanceService.update(+id, updateAttendanceDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.attendanceService.remove(+id);
  }
}
