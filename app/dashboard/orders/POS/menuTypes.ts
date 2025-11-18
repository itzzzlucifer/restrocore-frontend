export type MenuItem = {
  // MongoDB uses _id for the unique key
  _id: string; 
  name: string;
  price: number;
  category: string; // Add category field as required by the DB structure
  description?: string;
};

// Define the structure of an item within the order (menu item + quantity)
export interface OrderItem extends MenuItem {
  quantity: number;
}

// Since we are fetching from the API, we no longer need the MenuCategory type or the menuData array.
// export type MenuCategory = { ... }
// export const menuData: MenuCategory[] = [...]
