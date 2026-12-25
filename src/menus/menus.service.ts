<<<<<<< HEAD
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { Menu, menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = menus.map((m) => ({ ...m }));
  private nextId = 11;

  findAll(
    filter: { shop?: string; maxPrice?: number },
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter(
      (m) =>
        (filter.shop === undefined || m.shop === filter.shop) &&
        (filter.maxPrice === undefined || m.price <= filter.maxPrice),
    );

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

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((m) => {
      const text = `${m.name} ${m.shop}`.toLowerCase();
      return text.includes(k);
    });
  }

  findOne(id: number): Menu {
    const menu = this.items.find((m) => m.id === id);
    if (!menu) {
      throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    return menu;
  }

  create(dto: CreateMenuDto): Menu {
    const menu: Menu = {
      id: this.nextId++,
      name: dto.name,
      shop: dto.shop,
      category: dto.category,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };
    this.items.push(menu);
    return menu;
  }

  update(id: number, dto: UpdateMenuDto): Menu {
    const menu = this.findOne(id);
    if (dto.name !== undefined) menu.name = dto.name;
    if (dto.shop !== undefined) menu.shop = dto.shop;
    if (dto.category !== undefined) menu.category = dto.category;
    if (dto.price !== undefined) menu.price = dto.price;
    if (dto.spicyLevel !== undefined) menu.spicyLevel = dto.spicyLevel;
    return menu;
  }

  remove(id: number): void {
    const menu = this.findOne(id);
    this.items.splice(this.items.indexOf(menu), 1);
=======
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, type Menu } from '../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateMenuDto, UpdateMenuDto } from '../schemas/menus.schemas.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const where: Prisma.MenuWhereInput = {
      ...(shop !== undefined && { shop }),
      ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    };
    return this.prisma.$transaction(async (tx) => {
      const total = await tx.menu.count({ where });
      const totalPages = Math.ceil(total / limit);
      const data =
        page > totalPages
          ? []
          : await tx.menu.findMany({
              where,
              skip: (page - 1) * limit,
              take: limit,
              orderBy: { id: 'asc' },
            });
      return {
        data: data.map((m) => this.toResponse(m)),
        meta: { page, limit, total, totalPages },
      };
    });
  }

  async search(keyword: string) {
    const needle = keyword.trim().toLowerCase();
    const rows = await this.prisma.$queryRaw<Menu[]>`
      SELECT id, name, shop, category, price,
             spicy_level AS spicyLevel, sku, createdAt
      FROM menus
      WHERE LOCATE(
        CAST(${needle} AS BINARY),
        CAST(LOWER(CONCAT(name, ' ', shop)) AS BINARY)
      ) > 0
      ORDER BY id ASC
    `;
    return rows.map((m) => this.toResponse(m));
  }

  async findOne(id: number) {
    const menu = await this.prisma.menu.findUnique({ where: { id } });
    if (!menu) throw new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    return this.toResponse(menu);
  }

  async create(data: CreateMenuDto) {
    try {
      return this.toResponse(await this.prisma.menu.create({ data }));
    } catch (error) {
      throw this.toHttpError(error);
    }
  }

  async update(id: number, data: UpdateMenuDto) {
    try {
      return this.toResponse(
        await this.prisma.menu.update({ where: { id }, data }),
      );
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      throw this.toHttpError(error, id);
    }
  }

  private toResponse(menu: Menu) {
    return { ...menu, price: Number(menu.price) };
  }

  private toHttpError(error: unknown, id?: number): unknown {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError)) return error;

    if (error.code === 'P2025' && id !== undefined) {
      return new NotFoundException(`ไม่พบเมนูรหัส ${id}`);
    }
    if (error.code === 'P2002') {
      return new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [{ field: 'sku', message: 'sku นี้ถูกใช้ไปแล้ว' }],
      });
    }
    if (error.code === 'P2000') {
      return new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          { field: 'body', message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้' },
        ],
      });
    }
    return error;
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
  }
}