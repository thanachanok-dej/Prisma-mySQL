<<<<<<< HEAD
// src/equipments/equipments.controller.ts
import {
  Controller, Get, Post, Patch, Delete,
  Param, Query, Body, ParseIntPipe, HttpCode,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
=======
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EquipmentsService } from './equipments.service.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
import {
  CreateEquipmentSchema,
  UpdateEquipmentSchema,
  QueryEquipmentsSchema,
  SearchEquipmentsSchema,
<<<<<<< HEAD
  type CreateEquipmentDto,
  type UpdateEquipmentDto,
  type QueryEquipmentsDto,
  type SearchEquipmentsDto,
} from './schemas/equipment.schema.js';
=======
} from '../schemas/equipments.schema.js';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
  QueryEquipmentsDto,
  SearchEquipmentsDto,
} from '../schemas/equipments.schema.js';
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  @Get()
  findAll(
<<<<<<< HEAD
    @Query(new ZodValidationPipe(QueryEquipmentsSchema)) query: QueryEquipmentsDto,
  ) {
    return this.equipmentsService.findAll(
      {type:query.type, status:query.status}, query.page, query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema)) query: SearchEquipmentsDto,
=======
    @Query(new ZodValidationPipe(QueryEquipmentsSchema))
    query: QueryEquipmentsDto,
  ) {
    const { type, status, page, limit } = query;
    return this.equipmentsService.findAll(type, status, page, limit);
  }

  // ต้องอยู่ก่อน ':id'
  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchEquipmentsSchema))
    query: SearchEquipmentsDto,
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  ) {
    return { data: this.equipmentsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  create(
<<<<<<< HEAD
    @Body(new ZodValidationPipe(CreateEquipmentSchema)) dto: CreateEquipmentDto,
=======
    @Body(new ZodValidationPipe(CreateEquipmentSchema))
    dto: CreateEquipmentDto,
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  ) {
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
<<<<<<< HEAD
    @Body(new ZodValidationPipe(UpdateEquipmentSchema)) dto: UpdateEquipmentDto,
=======
    @Body(new ZodValidationPipe(UpdateEquipmentSchema))
    dto: UpdateEquipmentDto,
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  ) {
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}