export interface Character {
    id: string;
    name: string;
    realm: string;
    type: string;        // النوع
    description: string; // الوصف
    profession: string;  // المهنة
    role: string;        // الدور
    image: string;
}

export const charactersData: Character[] = [
    {
        id: 'riven-darval',
        name: 'ريفن دارفال',
        realm: 'عالم الجان',
        type: 'نصف جني / نصف بشري',
        description: 'شعر أسود – عيون حمراء متغيّرة',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الثانية في نقابة الصيادين',
        image: '/riven-darval.jpg'
    },
    {
        id: 'saji',
        name: 'ساجي',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'شعر بني – عيون زرقاء',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الثالثة في نقابة الصيادين',
        image: '/saji.jpg'
    },
    {
        id: 'khazan',
        name: 'خازان',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'شعر رمادي – عيون بنية',
        profession: 'صائد شياطين',
        role: 'الصياد الأكبر في نقابة الصيادين',
        image: '/khazan.jpg'
    },
    {
        id: 'luther-gray',
        name: 'لوثر جراي',
        realm: 'عالم البشر',
        type: 'بشري',
        description: 'شعر ابيض - طويل القامة',
        profession: 'قائد عسكري',
        role: 'قائد فرقة تتبع الخوارق في بلاك واتش',
        image: '/luther-gray.jpg'
    }
];
