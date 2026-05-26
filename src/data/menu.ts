export type MenuCategory = 'Breakfast' | 'Lunch' | 'Drinks' | 'Desserts'

export interface MenuItem {
  id: number
  category: MenuCategory
  name: string
  description: string
  price: string
  image: string
  popular?: boolean
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    category: 'Breakfast',
    name: 'Garden Toast Stack',
    description: 'Sourdough, whipped ricotta, avocado, herbs, and lemon oil.',
    price: '$12',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
    popular: true,
  },
  {
    id: 2,
    category: 'Breakfast',
    name: 'Honey Oat Bowl',
    description: 'Steel-cut oats, roasted pear, cinnamon, pistachio, and honey.',
    price: '$9',
    image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    category: 'Lunch',
    name: 'Roasted Tomato Panini',
    description: 'Mozzarella, basil pesto, tomato confit, and toasted ciabatta.',
    price: '$14',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80',
    popular: true,
  },
  {
    id: 4,
    category: 'Lunch',
    name: 'Harvest Grain Plate',
    description: 'Quinoa, greens, chickpeas, seasonal vegetables, and tahini.',
    price: '$16',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    category: 'Drinks',
    name: 'Velvet Flat White',
    description: 'Double ristretto with steamed milk and a silky microfoam finish.',
    price: '$5',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
    popular: true,
  },
  {
    id: 6,
    category: 'Drinks',
    name: 'Mint Cacao Cold Brew',
    description: 'Slow-steeped coffee, cacao, mint syrup, and oat milk.',
    price: '$6',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 7,
    category: 'Desserts',
    name: 'Pistachio Rose Cake',
    description: 'Tender sponge, rose cream, toasted pistachios, and citrus zest.',
    price: '$8',
    image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80',
    popular: true,
  },
  {
    id: 8,
    category: 'Desserts',
    name: 'Dark Chocolate Tart',
    description: 'Bittersweet ganache, cocoa crust, sea salt, and berry compote.',
    price: '$9',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80',
  },
]

export const categories: MenuCategory[] = ['Breakfast', 'Lunch', 'Drinks', 'Desserts']

export const popularItems = menuItems.filter((item) => item.popular)
