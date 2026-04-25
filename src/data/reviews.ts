export interface Review {
  id: string;
  name: string;
  avatar: string;
  tour: string;
  tourSlug: string;
  text: string;
  photos: string[];
  date: string;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Дана Сейткали',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Dana&backgroundColor=b6e3f4',
    tour: 'BTS TOUR Сеул + Пусан',
    tourSlug: 'bts-seoul-busan',
    text: 'Акерке — это не просто гид, это подруга, которая знает Сеул как свой карман. Благодаря ей попали на концерт BTS и не потерялись в толпе. До сих пор плачу от счастья, пересматривая видео 🤍',
    photos: [
      'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=400&q=80',
      'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=400&q=80',
    ],
    date: '2025-12-15',
  },
  {
    id: 'r2',
    name: 'Алия Нурланова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aliya&backgroundColor=ffd5dc',
    tour: 'Бали — изучаем остров',
    tourSlug: 'bali-island',
    text: 'Едем уже второй раз с Акерке! Бали в её исполнении — это не туристические маршруты из интернета, а настоящая жизнь острова. Еда в варунге рядом с локальными жителями, спа где нет ни одного туриста. Магия.',
    photos: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&q=80',
      'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&q=80',
    ],
    date: '2025-11-02',
  },
  {
    id: 'r3',
    name: 'Мадина Жаксыбекова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Madina&backgroundColor=c0aede',
    tour: 'Барселона + Будапешт',
    tourSlug: 'barcelona-budapest',
    text: 'POV: вы приехали в тур одна, думали будет неловко, а в итоге нашли подруг на всю жизнь. Маленькая группа — это так важно. Спасибо Акерке за атмосферу ✈️',
    photos: [
      'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&q=80',
    ],
    date: '2025-09-20',
  },
  {
    id: 'r4',
    name: 'Жанна Сабитова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Zhanna&backgroundColor=d1d4f9',
    tour: 'Япония: Токио + Киото',
    tourSlug: 'japan-tokyo-kyoto',
    text: 'Япония в моём вишлисте стояла 5 лет. Акерке буквально взяла меня за руку и провела через всё — от рамен-бара в Синдзюку до чайной церемонии в Киото. 20% лучше, чем 0% — это правда!',
    photos: [
      'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400&q=80',
      'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=400&q=80',
    ],
    date: '2025-10-05',
  },
  {
    id: 'r5',
    name: 'Камила Ахметова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kamila&backgroundColor=b6e3f4',
    tour: 'Португалия: Лиссабон + Порту',
    tourSlug: 'portugal-lisbon-porto',
    text: 'Всё организовано до мелочей: отели, трансферы, рестораны. Я просто наслаждалась. Паштел-де-ната в Белеме — лучшее, что я ела в жизни. Спасибо за такое путешествие 🌍',
    photos: [
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=400&q=80',
    ],
    date: '2025-11-18',
  },
];
