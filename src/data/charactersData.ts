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
        realm: 'عالم البشر',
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
        id: 'shadow-warrior',
        name: 'محارب الظلال',
        realm: 'عالم البشر',
        type: 'بشري',
        description: 'محارب غامض يرتدي العباءة السوداء، يحمل سيفاً ملعوناً يمتص أرواح أعدائه.',
        profession: 'سيد السيوف',
        role: 'حارس الحدود بين عالم الأحياء والأموات',
        image: '/hooded-character.png'
    },
    {
        id: 'elven-sage',
        name: 'حكيم الجان',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'ساحر قديم يحمل معرفة الأجداد، يستطيع التحكم في عناصر الطبيعة وشفاء الجروح العميقة.',
        profession: 'ساحر قديم',
        role: 'حامي المعرفة المقدسة والأسرار القديمة',
        image: '/hooded-character.png'
    },
    {
        id: 'demon-lord',
        name: 'سيد الشياطين',
        realm: 'أورفالم',
        type: 'شيطان',
        description: 'كيان من النار والغضب، يحكم جحافل الشياطين بقبضة من حديد ولهيب.',
        profession: 'حاكم الجحيم',
        role: 'قائد جيوش الظلام',
        image: '/hooded-character.png'
    },
    {
        id: 'mystic-guardian',
        name: 'حارس الأسرار',
        realm: 'عالم البشر',
        type: 'بشري',
        description: 'راهب منعزل يحرس أسرار قديمة يمكن أن تغير مصير العوالم.',
        profession: 'راهب',
        role: 'حارس الأختام القديمة',
        image: '/hooded-character.png'
    },
    {
        id: 'blood-knight',
        name: 'فارس الدماء',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'فارس يحمل عبء ماضي ملطخ بالدماء، يقاتل لاستعادة شرف عائلته المفقود.',
        profession: 'فارس',
        role: 'مقاتل يسعى للفداء',
        image: '/hooded-character.png'
    },
    {
        id: 'chaos-bringer',
        name: 'جالب الفوضى',
        realm: 'أورفالم',
        type: 'كيان فوضوي',
        description: 'كائن من الفوضى المطلقة، يستمتع بتشويه الواقع وإثارة الجنون.',
        profession: 'مشعوذ',
        role: 'عميل الفوضى الأعلى',
        image: '/hooded-character.png'
    }
];
