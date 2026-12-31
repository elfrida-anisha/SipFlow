export interface Beverage {
name: string;
description: string;
category: string;
image: string;
available: boolean;
}

export const beverages: Beverage[] = [
{
name: 'Black Coffee',
description: 'Rich and freshly brewed coffee.',
category: 'Coffee',
image: '/images/blackcoffee.jpg',
available: true,
},
{
name: 'Regular Coffee',
description: 'A classic cup of coffee.',
category: 'Coffee',
image: '/images/coffee.webp',
available: true,
},
{
name: 'Regular Tea',
description: 'Your familiar everyday tea.',
category: 'Tea',
image: '/images/tea.png',
available: true,
},
{
name: 'Black Tea',
description: 'Strong and refreshing brewed tea.',
category: 'Tea',
image: '/images/blacktea.webp',
available: true,
},
{
name: 'Green Tea',
description: 'A refreshing cup of green tea.',
category: 'Tea',
image: '/images/greentea.webp',
available: true,
},
{
name: 'Orange Juice',
description: 'A refreshing fruit drink.',
category: 'Juices',
image: '/images/orangejuice.png',
available: true,
},
{
name: 'Coconut Water',
description: 'Fresh and naturally refreshing.',
category: 'Juices',
image: '/images/coconutwater.webp',
available: true,
},
];

