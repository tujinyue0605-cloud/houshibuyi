export enum ProductCategory {
  CULTURAL = '文创类',
  MASS = '量产类',
  CUSTOM = '定制类',
  EXPERIENCE = '体验课程'
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  description?: string;
}

export interface NavItem {
  label: string;
  value: string;
}

export enum PageState {
  HOME = 'home',
  STORY = 'story',
  PRODUCTS = 'products',
  COOPERATION = 'cooperation',
  NEWS = 'news',
  CONTACT = 'contact'
}