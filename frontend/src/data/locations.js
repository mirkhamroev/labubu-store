// Branch + postamat pickup points. x/y are percentage coordinates on the
// stylized SVG brand map (not real geo coordinates).
export const LOCATIONS = [
  { id: 'tk1', type: 'branch', city: 'Ташкент', name: 'LABUBO Юнусабад', addr: 'ул. Амира Темура, 24', hours: '10:00–22:00', x: 30, y: 32 },
  { id: 'tk2', type: 'branch', city: 'Ташкент', name: 'LABUBO Chilonzor', addr: 'Чиланзарская, 12', hours: '10:00–22:00', x: 60, y: 66 },
  { id: 'tk3', type: 'branch', city: 'Ташкент', name: 'LABUBO Mega Planet', addr: 'ТРЦ Mega Planet', hours: '10:00–23:00', x: 76, y: 30 },
  { id: 'tk4', type: 'branch', city: 'Ташкент', name: 'LABUBO Compass', addr: 'ТРЦ Compass Mall', hours: '10:00–22:00', x: 44, y: 80 },
  { id: 'tp1', type: 'postamat', city: 'Ташкент', name: 'Постамат Юнусабад', addr: 'Universam · вход А', hours: '24/7', x: 34, y: 42 },
  { id: 'tp2', type: 'postamat', city: 'Ташкент', name: 'Постамат Beruniy', addr: 'ст. м. Beruniy', hours: '24/7', x: 66, y: 50 },
  { id: 'tp3', type: 'postamat', city: 'Ташкент', name: 'Постамат Next', addr: 'ТРЦ Next · 1 этаж', hours: '10:00–22:00', x: 52, y: 24 },
  { id: 'sm1', type: 'branch', city: 'Самарканд', name: 'LABUBO Регистан', addr: 'ул. Регистан, 5', hours: '10:00–21:00', x: 38, y: 44 },
  { id: 'sm2', type: 'branch', city: 'Самарканд', name: 'LABUBO Makon Mall', addr: 'Makon Mall', hours: '10:00–22:00', x: 66, y: 62 },
  { id: 'sp1', type: 'postamat', city: 'Самарканд', name: 'Постамат Сиаб', addr: 'Сиабский базар', hours: '24/7', x: 54, y: 32 },
  { id: 'al1', type: 'branch', city: 'Алматы', name: 'LABUBO Достык', addr: 'пр. Достык, 111', hours: '10:00–22:00', x: 32, y: 38 },
  { id: 'al2', type: 'branch', city: 'Алматы', name: 'LABUBO Mega', addr: 'Mega Alma-Ata', hours: '10:00–23:00', x: 64, y: 58 },
  { id: 'ap1', type: 'postamat', city: 'Алматы', name: 'Постамат Абая', addr: 'пр. Абая', hours: '24/7', x: 50, y: 28 },
  { id: 'ap2', type: 'postamat', city: 'Алматы', name: 'Постамат Esentai', addr: 'Esentai Mall', hours: '10:00–22:00', x: 72, y: 40 },
  { id: 'as1', type: 'branch', city: 'Астана', name: 'LABUBO Khan Shatyr', addr: 'ТРЦ Хан Шатыр', hours: '10:00–22:00', x: 42, y: 36 },
  { id: 'as2', type: 'branch', city: 'Астана', name: 'LABUBO Mega Silk Way', addr: 'Mega Silk Way', hours: '10:00–23:00', x: 66, y: 60 },
  { id: 'asp1', type: 'postamat', city: 'Астана', name: 'Постамат Nur', addr: 'ЖК Nur Alem', hours: '24/7', x: 54, y: 26 },
]

export const CITIES = ['Ташкент', 'Самарканд', 'Алматы', 'Астана']
