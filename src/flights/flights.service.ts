import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Flight } from './entities/flight.entity';
import { CreateFlightDto } from './dto/create-flight.dto';
import { UpdateFlightDto } from './dto/update-flight.dto';

@Injectable()
export class FlightsService {
  constructor(
    @InjectRepository(Flight)
    private readonly flightRepository: Repository<Flight>,
  ) { }

  create(createFlightDto: CreateFlightDto) {
    const flight = this.flightRepository.create(createFlightDto);
    return this.flightRepository.save(flight);
  }

  findAll() {
    return this.flightRepository.find();
  }

  findOne(id: number) {
    return this.flightRepository.findOneBy({ id });
  }

  async update(id: number, updateFlightDto: UpdateFlightDto) {
    await this.flightRepository.update(id, updateFlightDto);
    return this.findOne(id);
  }

  remove(id: number) {
    return this.flightRepository.delete(id);
  }
}
