export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    description: string;
}

export const PRODUCTS: Product[] = [
    {
        id: '1',
        name: 'Ноутбук Apple MacBook Air M2',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
        description: 'Надзвичайно легкий і потужний ноутбук на базі чипа M2. Ідеальний для навчання та роботи.'
    },
    {
        id: '2',
        name: 'Смартфон iPhone 15 Pro',
        price: 999,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80',
        description: 'Новий титановий корпус, потужний процесор A17 Pro та неймовірна камера.'
    },
    {
        id: '3',
        name: 'Навушники Sony WH-1000XM5',
        price: 350,
        image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=800&q=80',
        description: 'Найкраще активне шумозаглушення на ринку та до 30 годин автономної роботи.'
    }
];