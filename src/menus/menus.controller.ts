<<<<<<< HEAD
// src/menus/menus.controller.ts
import {
  Controller, Get, Post, Patch, Delete,
  Param, Query, Body, ParseIntPipe, HttpCode,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
=======
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/zod-validation.pipe.js';
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
<<<<<<< HEAD
  type CreateMenuDto,
  type UpdateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
} from './schemas/menu.schema.js';
=======
  MenuIdSchema,
} from '../schemas/menus.schemas.js';
import type {
  CreateMenuDto,
  UpdateMenuDto,
  QueryMenusDto,
  SearchMenusDto,
  MenuIdDto,
} from '../schemas/menus.schemas.js';
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  @Get()
<<<<<<< HEAD
  findAll(@Query(new ZodValidationPipe(QueryMenusSchema)) query: QueryMenusDto) {
    return this.menusService.findAll(
      {shop:query.shop, maxPrice:    query.maxPrice}, query.page, query.limit,
    );
  }

  @Get('search')
  search(@Query(new ZodValidationPipe(SearchMenusSchema)) query: SearchMenusDto) {
    return { data: this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
=======
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    const { shop, maxPrice, page, limit } = query;
    return this.menusService.findAll(shop, maxPrice, page, limit);
  }

  @Get('search')
  async search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return { data: await this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
    return this.menusService.findOne(id);
  }

  @Post()
<<<<<<< HEAD
  create(@Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto) {
=======
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema))
    dto: CreateMenuDto,
  ) {
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(
<<<<<<< HEAD
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
=======
    @Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto,
    @Body(new ZodValidationPipe(UpdateMenuSchema))
    dto: UpdateMenuDto,
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  ) {
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
<<<<<<< HEAD
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
=======
  remove(@Param(new ZodValidationPipe(MenuIdSchema)) { id }: MenuIdDto) {
    return this.menusService.remove(id);
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  }
}