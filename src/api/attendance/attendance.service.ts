import { Injectable } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Attendance } from './entities/attendance.entity';
import { Repository } from 'typeorm';
import { User } from '../auth/entities/user.entity';


@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private profileRepository: Repository<Attendance>,
    @InjectRepository(User)
    private userRepository: Repository<User>) { }

  private getDistanceInMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371000;
    const toRad = (x: number) => (x * Math.PI) / 180;

    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  }

  async create(createAttendanceDto: CreateAttendanceDto, targetLat: number, targetLon: number) {
    const distance = this.getDistanceInMeters(createAttendanceDto.latitude, createAttendanceDto.longitude, targetLat, targetLon);
    const user = await this.userRepository.findOne({
      where: { id: createAttendanceDto.userId },
    });
    if (!user) {
      throw new Error('Хэрэглэгч олдсонгүй');
    }

    if (distance > 100) {
      throw new Error('Чуулган дээрээ очиж ирцээ бүртгүүлээрэй');
    }
    const attendance = this.profileRepository.create({
      userId: createAttendanceDto.userId,
      latitude: createAttendanceDto.latitude,
      longitude: createAttendanceDto.longitude,
    });
    return this.profileRepository.save(attendance);
  }

  findAll() {
    return `This action returns all attendance`;
  }

  findOne(id: number) {
    return `This action returns a #${id} attendance`;
  }

  update(id: number, updateAttendanceDto: UpdateAttendanceDto) {
    return `This action updates a #${id} attendance`;
  }

  remove(id: number) {
    return `This action removes a #${id} attendance`;
  }
}
