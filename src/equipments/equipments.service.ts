import { Injectable, NotFoundException } from '@nestjs/common';
<<<<<<< HEAD
import { CreateEquipmentDto } from './dto/create-equipments.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipments.dto.js';
import { Equipment, equipments } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = equipments.map((e) => ({ ...e }));
  private nextId = 11;

  findAll(
    filter: { type?: string; status?: string },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (e) =>
        (filter.type === undefined || e.type === filter.type) &&
        (filter.status === undefined || e.status === filter.status),
    );

=======
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { equipments, Equipment } from './equipments.data.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 11;

  findAll(
    type: string | undefined,
    status: string | undefined,
    page: number,
    limit: number,
  ) {
    let filtered = this.items;

    if (type !== undefined) {
      filtered = filtered.filter((e) => e.type === type);
    }

    if (status !== undefined) {
      filtered = filtered.filter((e) => e.status === status);
    }
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

<<<<<<< HEAD
  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(k));
  }

  findOne(id: number): Equipment {
    const equipment = this.items.find((e) => e.id === id);
    if (!equipment) {
      throw new NotFoundException(`ไม่พบอุปกรณ์รหัส ${id}`);
    }
    return equipment;
  }

  create(dto: CreateEquipmentDto): Equipment {
    const equipment: Equipment = {
      id: this.nextId++,
      name: dto.name,
      type: dto.type,
      status: dto.status,
      pricePerDay: dto.pricePerDay,
      year: dto.year,
    };
    this.items.push(equipment);
    return equipment;
  }

  update(id: number, dto: UpdateEquipmentDto): Equipment {
    const equipment = this.findOne(id);
    if (dto.name !== undefined) equipment.name = dto.name;
    if (dto.type !== undefined) equipment.type = dto.type;
    if (dto.status !== undefined) equipment.status = dto.status;
    if (dto.pricePerDay !== undefined) equipment.pricePerDay = dto.pricePerDay;
    if (dto.year !== undefined) equipment.year = dto.year;
    return equipment;
  }

  remove(id: number): void {
    const equipment = this.findOne(id);
    this.items.splice(this.items.indexOf(equipment), 1);
  }
}
=======
  search(q: string) {
    const keyword = q.trim().toLowerCase();
    return this.items.filter((e) => e.name.toLowerCase().includes(keyword));
  }

  findOne(id: number) {
    const item = this.items.find((e) => e.id === id);
    if (!item) throw new NotFoundException(`ไม่พบอุปกรณ์ id ${id}`);
    return item;
  }

  create(dto: CreateEquipmentDto) {
    const item = { id: this.nextId++, ...dto };
    this.items.push(item);
    return item;
  }

  update(id: number, dto: UpdateEquipmentDto) {
    const item = this.findOne(id);
    Object.assign(item, dto);
    return item;
  }

  remove(id: number): void {
    const index = this.items.findIndex((e) => e.id === id);
    if (index === -1) throw new NotFoundException(`ไม่พบอุปกรณ์ id ${id}`);
    this.items.splice(index, 1);
  }
}
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
