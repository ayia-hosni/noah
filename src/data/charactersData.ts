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
        id: 'nika',
        name: 'نيكا',
        realm: 'عالم الجان',
        type: 'روح',
        description: 'بيضاء البشرة، شعر أشقر، حضور هادئ يخفي قوة قديمة.',
        profession: 'إحدى الأرواح الخمسة القديمة',
        role: 'الروح المختومة داخل جسد ريفن',
        image: '/nika.jpg'
    },

    {
        id: 'throckell',
        name: 'تروكيل',
        realm: 'عالم الجن',
        type: 'جني',
        description: 'طويل البنية شعر طويل بني',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الاولى في نقابة الصيادين',
        image: '/throckell.jpg'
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
        id: 'airon',
        name: 'أيرون',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'شعر أشقر، بشرة بيضاء، فارس منضبط لا يعرف التردد.',
        profession: 'فارس مقدس',
        role: 'تنفيذ أوامر الملك والفارس الأعلى',
        image: '/airon.jpg'
    },

    {
        id: 'the-baron',
        name: 'البارون',
        realm: 'عالم الجان',
        type: 'مجهول',
        description: 'رجل سمين اصلع',
        profession: 'حاكم',
        role: 'حاكم القرية المجهولة على طرف مملكة الجن',
        image: '/baron.jpg'
    },
    {
        id: 'radmont',
        name: 'رادمونت',
        realm: 'عالم أورفالم',
        type: 'شيطان',
        description: 'رجل طويل القامة شاحب البشرة.',
        profession: 'ملك أورفالم',
        role: 'توحيد جميع العوالم في عالم واحد',
        image: '/radmont.png'
    },
    {
        id: 'chupacabra',
        name: 'التشوباكابرا',
        realm: 'عالم أورفالم',
        type: 'شيطان',
        description: 'كائن قصير القامة رمادي البشرة، يشتهر بعينيه الزرقاوين المتوهجتين.',
        profession: 'شيطان ساحر',
        role: 'صناعة الأدوات السحرية واللعنات والتعاويذ لصالح الشياطين.',
        image: '/chupacabra.jpg'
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
    },
    {
        id: 'samuel-rabt',
        name: 'صامويل رابت',
        realm: 'عالم البشر',
        type: 'بشري',
        description: 'رجل أبيض البشرة طويل الشعر، ملامح هادئة.',
        profession: 'زعيم منظمة إرهابية',
        role: 'خلق الفساد ونشر نفوذ الشياطين داخل عالم البشر.',
        image: '/samuel.jpg'
    },
];
