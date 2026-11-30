/**
 * Clearly-labelled demo listings.
 * These are sample records used when Firestore has too few real properties.
 * They are NEVER presented as verified real listings.
 */
const img = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const demoProperties = [
  {
    id: 'demo-cairo-01',
    isDemo: true,
    title: 'Bright furnished apartment near Cairo University',
    titleAr: 'شقة مفروشة مشرقة قرب جامعة القاهرة',
    description:
      'A bright, fully furnished two-bedroom apartment in a quiet street close to Cairo University. The apartment has a spacious living area, a fitted kitchen and a balcony. Public transport and local services are within easy walking distance.',
    descriptionAr:
      'شقة غرفتين مفروشة بالكامل في شارع هادئ قريب من جامعة القاهرة. تضم مساحة معيشة واسعة ومطبخًا مجهزًا وشرفة. المواصلات العامة والخدمات المحلية على بُعد دقائق سيرًا.',
    city: 'Cairo',
    cityAr: 'القاهرة',
    address: 'Gamaa Street, Giza — near Cairo University',
    addressAr: 'شارع الجامعة، الجيزة — قرب جامعة القاهرة',
    price: 6500,
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 1,
    furnished: true,
    available: true,
    images: [
      img('photo-1522708323590-d24dbb6b0267'),
      img('photo-1600607687939-ce8a6c25118c'),
      img('photo-1484154218962-a197022b5858'),
    ],
    amenities: ['WiFi', 'Air conditioning', 'Kitchen', 'Balcony', 'Laundry'],
    amenitiesAr: ['واي فاي', 'تكييف', 'مطبخ', 'شرفة', 'غسيل'],
    createdAt: null,
  },
  {
    id: 'demo-alex-02',
    isDemo: true,
    title: 'Cozy shared room in Alexandria',
    titleAr: 'غرفة مشتركة مريحة في الإسكندرية',
    description:
      'A comfortable shared room in a friendly student flat near Alexandria University. Ideal for students looking for an affordable option with a social atmosphere. All bills are included in the monthly price.',
    descriptionAr:
      'غرفة مشتركة مريحة في شقة طلابية ودية قرب جامعة الإسكندرية. مثالية للطلاب الذين يبحثون عن خيار اقتصادي بأجواء اجتماعية. جميع الفواتير مشمولة في السعر الشهري.',
    city: 'Alexandria',
    cityAr: 'الإسكندرية',
    address: 'El Meshat, Alexandria — near Alexandria University',
    addressAr: 'المشطة، الإسكندرية — قرب جامعة الإسكندرية',
    price: 2200,
    type: 'shared',
    bedrooms: 1,
    bathrooms: 2,
    furnished: true,
    available: true,
    images: [
      img('photo-1554995207-c18c203602cb'),
      img('photo-1505693416388-ac5ce068fe85'),
      img('photo-1493809842364-78817add7ffb'),
    ],
    amenities: ['WiFi', 'Kitchen', 'Laundry', 'Utilities included'],
    amenitiesAr: ['واي فاي', 'مطبخ', 'غسيل', 'المرافق مشمولة'],
    createdAt: null,
  },
  {
    id: 'demo-giza-03',
    isDemo: true,
    title: 'Modern studio close to Zayed University',
    titleAr: 'استوديو حديث قرب جامعة الزايد',
    description:
      'A modern studio with an open-plan living space, ideal for a student who wants privacy and convenience. Located in a new compound with security and easy access to the university shuttle.',
    descriptionAr:
      'استوديو حديث بمساحة معيشة مفتوحة، مثالي لطالب يبحث عن الخصوصية والراحة. يقع في كمبوند جديد مع أمن وسهولة الوصول إلى باص الجامعة.',
    city: 'Giza',
    cityAr: 'الجيزة',
    address: 'Sheikh Zayed, Giza',
    addressAr: 'الشيخ زايد، الجيزة',
    price: 7200,
    type: 'studio',
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    available: true,
    images: [
      img('photo-1560448204-e02f11c3d0e2'),
      img('photo-1600566753190-17f0baa2a6c3'),
      img('photo-1524758631624-e2822e304c36'),
    ],
    amenities: ['WiFi', 'Air conditioning', 'Parking', 'Security', 'Gym'],
    amenitiesAr: ['واي فاي', 'تكييف', 'مواقف سيارات', 'أمن', 'صالة رياضية'],
    createdAt: null,
  },
  {
    id: 'demo-mansoura-04',
    isDemo: true,
    title: 'Budget-friendly room near Mansoura University',
    titleAr: 'غرفة اقتصادية قرب جامعة المنصورة',
    description:
      'An affordable, clean room in a shared apartment close to the main university campus. Suitable for students who want a practical base at a low monthly cost.',
    descriptionAr:
      'غرفة نظيفة وبأسعار معقولة في شقة مشتركة قرب الحرم الجامعي الرئيسي. مناسبة للطلاب الذين يريدون قاعدة عملية بتكلفة شهرية منخفضة.',
    city: 'Mansoura',
    cityAr: 'المنصورة',
    address: 'El Gomhouria Street, Mansoura',
    addressAr: 'شارع الجمهورية، المنصورة',
    price: 1700,
    type: 'room',
    bedrooms: 1,
    bathrooms: 1,
    furnished: false,
    available: true,
    images: [
      img('photo-1502672260266-1c1ef2d93688'),
      img('photo-1616486338812-3dadae4b4ace'),
    ],
    amenities: ['Kitchen', 'Balcony'],
    amenitiesAr: ['مطبخ', 'شرفة'],
    createdAt: null,
  },
  {
    id: 'demo-luxor-05',
    isDemo: true,
    title: 'Sunny two-bedroom flat in Luxor',
    titleAr: 'شقة غرفتين مشمسة في الأقصر',
    description:
      'A sunny, unfurnished flat in a calm neighbourhood, perfect for students who prefer to set up their own space. Close to local markets and transport.',
    descriptionAr:
      'شقة غير مفروشة ومشرقة في حي هادئ، مثالية لطلاب يفضلون تجهيز مساحتهم بأنفسهم. قرب الأسواق المحلية والمواصلات.',
    city: 'Luxor',
    cityAr: 'الأقصر',
    address: 'El Nakhil Street, Luxor',
    addressAr: 'شارع النخيل، الأقصر',
    price: 2800,
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 1,
    furnished: false,
    available: true,
    images: [
      img('photo-1512917774080-9991f1c4c750'),
      img('photo-1600585154340-be6161a56a0c'),
    ],
    amenities: ['Balcony', 'Kitchen', 'Parking'],
    amenitiesAr: ['شرفة', 'مطبخ', 'مواقف سيارات'],
    createdAt: null,
  },
  {
    id: 'demo-tanta-06',
    isDemo: true,
    title: 'Student dorm room in Tanta',
    titleAr: 'غرفة سكن طلابي في طنطا',
    description:
      'A simple dorm room in a student residence close to Tanta University. Shared facilities, study areas and a friendly community.',
    descriptionAr:
      'غرفة بسيطة في سكن طلابي قرب جامعة طنطا. مرافق مشتركة ومناطق مذاكرة ومجتمع ودود.',
    city: 'Tanta',
    cityAr: 'طنطا',
    address: 'El Bab Street, Tanta',
    addressAr: 'شارع الباب، طنطا',
    price: 1400,
    type: 'dorm',
    bedrooms: 1,
    bathrooms: 1,
    furnished: true,
    available: false,
    images: [
      img('photo-1595576508898-0ad5c879a061'),
      img('photo-1618221195710-dd6b41faaea6'),
    ],
    amenities: ['WiFi', 'Study area', 'Laundry'],
    amenitiesAr: ['واي فاي', 'منطقة مذاكرة', 'غسيل'],
    createdAt: null,
  },
  {
    id: 'demo-port Said-07',
    isDemo: true,
    title: 'Sea-view apartment in Port Said',
    titleAr: 'شقة بإطلالة على البحر في بورسعيد',
    description:
      'A spacious apartment with a sea view in Port Said. Two bedrooms, a large living room and a balcony overlooking the promenade.',
    descriptionAr:
      'شقة واسعة بإطلالة على البحر في بورسعيد. غرفتان نوم وصالة معيشة كبيرة وشرفة تطل على الكورنيش.',
    city: 'Port Said',
    cityAr: 'بورسعيد',
    address: 'El Corniche, Port Said',
    addressAr: 'الكورنيش، بورسعيد',
    price: 5300,
    type: 'apartment',
    bedrooms: 2,
    bathrooms: 2,
    furnished: false,
    available: true,
    images: [
      img('photo-1600607687920-4e2a09cf159d'),
      img('photo-1600210492486-724fe5c67fb0'),
    ],
    amenities: ['Balcony', 'Kitchen', 'Parking', 'Sea view'],
    amenitiesAr: ['شرفة', 'مطبخ', 'مواقف سيارات', 'إطلالة بحرية'],
    createdAt: null,
  },
  {
    id: 'demo-assiut-08',
    isDemo: true,
    title: 'Furnished family flat in Assiut',
    titleAr: 'شقة مفروشة في أسيوط',
    description:
      'A well-maintained furnished flat near Assiut University, with three bedrooms and a full kitchen. Good for students sharing with family.',
    descriptionAr:
      'شقة مفروشة جيدة الصيانة قرب جامعة أسيوط، بثلاث غرف نوم ومطبخ كامل. مناسبة للطلاب الذين يتشاركون مع أسرهم.',
    city: 'Assiut',
    cityAr: 'أسيوط',
    address: 'El Gamaa Street, Assiut',
    addressAr: 'شارع الجامعة، أسيوط',
    price: 3900,
    type: 'apartment',
    bedrooms: 3,
    bathrooms: 2,
    furnished: true,
    available: true,
    images: [
      img('photo-1600566753086-00f18fb6b3ea'),
      img('photo-1616486029423-aaa4789e8c9a'),
    ],
    amenities: ['WiFi', 'Air conditioning', 'Kitchen', 'Balcony'],
    amenitiesAr: ['واي فاي', 'تكييف', 'مطبخ', 'شرفة'],
    createdAt: null,
  },
];

export const cities = [
  {
    key: 'Cairo',
    label: 'Cairo',
    labelAr: 'القاهرة',
    image: img('photo-1572252009286-268acec5ca0a', 900),
  },
  {
    key: 'Alexandria',
    label: 'Alexandria',
    labelAr: 'الإسكندرية',
    image: img('photo-1594808815295-52034d585f56', 900),
  },
  {
    key: 'Giza',
    label: 'Giza',
    labelAr: 'الجيزة',
    image: img('photo-1568322445389-f64ac2515020', 900),
  },
  {
    key: 'Mansoura',
    label: 'Mansoura',
    labelAr: 'المنصورة',
    image: img('photo-1633033254409-bd538e785f51', 900),
  },
  {
    key: 'Luxor',
    label: 'Luxor',
    labelAr: 'الأقصر',
    image: img('photo-1629468855534-450d7c4c5f72', 900),
  },
  {
    key: 'Aswan',
    label: 'Aswan',
    labelAr: 'أسوان',
    image: img('photo-1654612514062-7cc235e7b68c', 900),
  },
];

export const propertyTypes = [
  { key: 'apartment', label: 'Apartment', labelAr: 'شقة' },
  { key: 'shared', label: 'Shared room', labelAr: 'غرفة مشتركة' },
  { key: 'studio', label: 'Studio', labelAr: 'استوديو' },
  { key: 'dorm', label: 'Student dorm', labelAr: 'سكن طلابي' },
  { key: 'room', label: 'Private room', labelAr: 'غرفة خاصة' },
];

export const cityNames = [
  ...cities.map((c) => ({ key: c.key, label: c.label, labelAr: c.labelAr })),
  { key: 'Tanta', label: 'Tanta', labelAr: 'طنطا' },
  { key: 'Port Said', label: 'Port Said', labelAr: 'بورسعيد' },
  { key: 'Assiut', label: 'Assiut', labelAr: 'أسيوط' },
  { key: 'Zagazig', label: 'Zagazig', labelAr: 'الزقازيق' },
];
