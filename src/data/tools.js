export const categories = [
  { id: 'all', label: 'Все инструменты', icon: '🛠️' },
  { id: 'image', label: 'Изображения', icon: '🖼️' },
  { id: 'text', label: 'Текст', icon: '📝' },
  { id: 'calc', label: 'Калькуляторы', icon: '🔢' },
  { id: 'design', label: 'Дизайн', icon: '🎨' },
  { id: 'convert', label: 'Конвертеры', icon: '🔄' },
]

export const tools = [
  // Images
  { id: 'img-convert', category: 'image', icon: '🔄', title: 'Конвертер изображений', desc: 'Конвертируй PNG, JPG, WebP, GIF онлайн без потери качества', tags: ['PNG', 'JPG', 'WebP', 'конвертер'] },
  { id: 'img-compress', category: 'image', icon: '🗜️', title: 'Сжатие изображений', desc: 'Уменьши размер фото без видимой потери качества', tags: ['сжатие', 'оптимизация', 'фото'] },
  { id: 'img-resize', category: 'image', icon: '📐', title: 'Изменение размера', desc: 'Измени размер картинки до нужных пикселей или процентов', tags: ['размер', 'пиксели', 'масштаб'] },
  // Text
  { id: 'password', category: 'text', icon: '🔑', title: 'Генератор паролей', desc: 'Создавай надёжные случайные пароли с нужными параметрами', tags: ['пароль', 'безопасность', 'генератор'] },
  { id: 'wordcount', category: 'text', icon: '📊', title: 'Счётчик слов', desc: 'Считай слова, символы, предложения и абзацы в тексте', tags: ['слова', 'символы', 'текст'] },
  { id: 'json-format', category: 'text', icon: '{ }', title: 'JSON форматтер', desc: 'Форматируй и валидируй JSON — красиво и с подсветкой ошибок', tags: ['JSON', 'форматтер', 'код'] },
  { id: 'text-case', category: 'text', icon: 'Aa', title: 'Смена регистра', desc: 'Переводи текст в ВЕРХНИЙ, нижний, Заглавный и другие форматы', tags: ['регистр', 'текст', 'перевод'] },
  // Calculators
  { id: 'percent', category: 'calc', icon: '%', title: 'Калькулятор процентов', desc: 'Считай проценты, скидки, наценки и изменения значений', tags: ['проценты', 'скидка', 'расчёт'] },
  { id: 'loan', category: 'calc', icon: '🏦', title: 'Калькулятор кредита', desc: 'Рассчитай ежемесячный платёж, переплату и график погашения', tags: ['кредит', 'ипотека', 'платёж'] },
  { id: 'currency', category: 'calc', icon: '💱', title: 'Конвертер валют', desc: 'Конвертируй валюты по актуальному курсу в реальном времени', tags: ['валюта', 'курс', 'доллар', 'рубль'] },
  // Design
  { id: 'color-palette', category: 'design', icon: '🎨', title: 'Генератор палитр', desc: 'Создавай гармоничные цветовые палитры для дизайна', tags: ['палитра', 'цвета', 'дизайн'] },
  { id: 'hex-rgb', category: 'design', icon: '🌈', title: 'HEX ↔ RGB конвертер', desc: 'Мгновенно конвертируй цвета между HEX, RGB, HSL форматами', tags: ['HEX', 'RGB', 'HSL', 'цвет'] },
  { id: 'gradient', category: 'design', icon: '✨', title: 'Генератор градиентов', desc: 'Создавай красивые CSS градиенты и копируй готовый код', tags: ['градиент', 'CSS', 'фон'] },
  // Convert
  { id: 'units', category: 'convert', icon: '📏', title: 'Конвертер единиц', desc: 'Конвертируй длину, вес, температуру, площадь и объём', tags: ['единицы', 'метры', 'километры', 'килограммы'] },
  { id: 'base64', category: 'convert', icon: '🔤', title: 'Base64 кодировщик', desc: 'Кодируй и декодируй текст и файлы в формат Base64', tags: ['Base64', 'кодировка', 'декодирование'] },
  { id: 'url-encode', category: 'convert', icon: '🔗', title: 'URL кодировщик', desc: 'Кодируй и декодируй URL строки для безопасной передачи', tags: ['URL', 'кодировка', 'ссылка'] },
]
