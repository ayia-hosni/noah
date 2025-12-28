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
        description: 'رجل طويل القامة، بشرة بيضاء، شعر أسود قصير وعينان حمراوان لامعتان. يرتدي درعًا جلديًا أسود مع عباءة داكنة',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الثانية في نقابة الصيادين',
        image: '/riven-darval.jpg'
    },
    {
        id: 'nika',
        name: 'نيكا',
        realm: 'عالم الجان',
        type: 'روح',
        description: 'فتاة متوسطة الطول، شعر أشقر قصير، ترتدي فستانًا أبيض شفافًا، يحيط بها وهج ذهبي خفيف.',
        profession: 'إحدى الأرواح الخمسة القديمة',
        role: 'الروح المختومة داخل جسد ريفن',
        image: '/nika.jpg'
    },

    {
        id: 'throckell',
        name: 'تروكيل',
        realm: 'عالم الجن',
        type: 'جني',
        description: 'رجل طويل القامة، شعره طويل مربوط للخلف، لحية كثيفة، يرتدي درعًا جلديًا أسود',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الاولى في نقابة الصيادين',
        image: '/throckell.jpg'
    },

    {
        id: 'saji',
        name: 'ساجي',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'رجل متوسط القامة، شعره طويل أسود، عيناه زرقاوان، يرتدي درع أسود بسيط ',
        profession: 'صائد شياطين',
        role: 'قائد الفرقة الثالثة في نقابة الصيادين',
        image: '/saji.jpg'
    },
    {
        id: 'khazan',
        name: 'خازان',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'رجل متوسط القامة، بشرته فاتحة، شعره قصير رمادي، يرتدي درعًا جلديًا داكنًا مزخرفًا بتفاصيل معدنية خفيفة.',
        profession: 'صائد شياطين',
        role: 'الصياد الأكبر في نقابة الصيادين',
        image: '/khazan.jpg'
    },
    {
        id: 'airon',
        name: 'أيرون',
        realm: 'عالم الجان',
        type: 'جني',
        description: 'رجل طويل القامة، شعر أشقر، يرتدي درعًا فضيًا كاملًا ',
        profession: 'فارس مقدس',
        role: 'تنفيذ أوامر الملك والفارس الأعلى',
        image: '/airon.jpg'
    },

    {
        id: 'the-baron',
        name: 'البارون',
        realm: 'عالم الجان',
        type: 'مجهول',
        description: '  رجل ممتلئ الجسد، أصلع الرأس، يرتدي عباءة حمراء فاخرة مزخرفة بخيوط ذهبية.',
        profession: 'حاكم',
        role: 'حاكم القرية المجهولة على طرف مملكة الجن',
        image: '/baron.jpg'
    },
    {
        id: 'radmont',
        name: 'رادمونت',
        realm: 'عالم أورفالم',
        type: 'شيطان',
        description: 'رجل طويل القامة، بشرته بيضاء شاحبة، شعره داكن، يرتدي ملابس سوداء..',
        profession: 'ملك أورفالم',
        role: 'توحيد جميع العوالم في عالم واحد',
        image: '/radmont.png'
    },
    {
        id: 'farkas',
        name: 'فاركاس',
        realm: 'عالم أورفالم',
        type: 'شيطان',
        description: 'شيطان طويل القامة، جسده مغطّى بحراشف سوداء تشبه جلد التنين، له قرنان بارزان وجناحان ضخمان ممتدان من ظهره، وعينان حمراوان متوهجتان .',
        profession: 'متحالف مع صامويل رابت',
        role: 'قتل ريفن دارفال',
        image: '/farkas.jpg'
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
        description: 'رجل طويل القامة، شعره قصير رمادي، يرتدي بدلة سوداء رسمية بمظهر صارم.',
        profession: 'قائد عسكري',
        role: 'قائد فرقة تتبع الخوارق في بلاك واتش',
        image: '/luther-gray.jpg'
    },
    {
        id: 'samuel-rabt',
        name: 'صامويل رابت',
        realm: 'عالم البشر',
        type: 'بشري',
        description: 'رجل أبيض البشرة، متوسط القامة، شعره أسود طويل، يرتدي ملابس سوداء رسمية ويضع دائمًا قفازات جلدية.',
        profession: 'زعيم منظمة إرهابية',
        role: 'خلق الفساد ونشر نفوذ الشياطين داخل عالم البشر.',
        image: '/samuel.jpg'
    },
];
