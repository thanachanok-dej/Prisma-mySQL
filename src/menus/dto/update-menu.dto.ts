<<<<<<< HEAD
import type { MenuCategory } from '../menus.data.js';

export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: MenuCategory;
  price?: number;
  spicyLevel?: number;
}
=======
import { PartialType } from '@nestjs/mapped-types';
import { CreateMenuDto } from './create-menu.dto.js';

export class UpdateMenuDto extends PartialType(CreateMenuDto) {
  name!: string;
  shop!: string;
  category!: string;
  price!: number;
  spicyLevel!: number;
}
>>>>>>> a8bef86 (finally i'm done | happy christmas & happy new year)
