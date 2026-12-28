import { response, users } from './apiFixtures.js';
export const products = [
  { id: 1, title: 'Green Backpack', description: 'A useful green backpack.', price: 20, stock: 3, category: 'bags', brand: 'FinTrack', rating: 4.5, thumbnail: '/backpack.png', images: ['/backpack.png'] },
  { id: 2, title: 'Desk Lamp', description: 'Light for your desk.', price: 10, stock: 5, category: 'lighting', brand: 'Study', rating: 4.8, thumbnail: '/lamp.png' },
  { id: 3, title: 'Blue Backpack', description: 'Another backpack.', price: 30, stock: 0, category: 'bags', brand: 'Study', rating: 4.2, thumbnail: '/blue.png' },
];
export function mockShopApi() {
  fetch.mockImplementation(async (url) => {
    if (url.includes('dummyjson.com/products?')) return response({ products, total: products.length });
    if (/dummyjson.com\/products\/\d+$/.test(url)) return response(products.find((product) => product.id === Number(url.split('/').at(-1))));
    if (url.includes('jsonplaceholder')) return response(users);
    throw new Error(`Unexpected URL: ${url}`);
  });
}
export const demoSession = { id: 'demo:aidar@example.com', name: 'Айдар', email: 'aidar@example.com', role: 'Покупатель' };
