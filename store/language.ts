import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Lang = "uz" | "ru";

const translations: Record<string, Record<Lang, string>> = {
  // Dashboard
  "bosh_sahifa": { uz: "Bosh sahifa", ru: "Главная" },
  "xush_kelibsiz": { uz: "Xush kelibsiz", ru: "Добро пожаловать" },
  "samarqand_viloyati": { uz: "Samarqand shahar hokimligi", ru: "Хокимият города Самарканда" },
  "umumiy_uylar": { uz: "Umumiy uylar", ru: "Всего домов" },
  "band_uylar": { uz: "Band uylar", ru: "Занятые дома" },
  "bosh_uylar": { uz: "Bo'sh uylar", ru: "Свободные дома" },
  "muddat_yaqin": { uz: "Muddat yaqin", ru: "Срок истекает" },
  "ijtimoiy_oilalar": { uz: "Ijtimoiy oilalar", ru: "Социальные семьи" },
  "arizalar": { uz: "Arizalar", ru: "Заявления" },
  "ai_tavsiyalar": { uz: "AI tavsiyalar", ru: "Рекомендации ИИ" },
  "songgi_arizalar": { uz: "So'nggi arizalar", ru: "Последние заявления" },
  "barqaror_holat": { uz: "Barqaror holat", ru: "Стабильное состояние" },
  "taqsimot_kutilmoqda": { uz: "Taqsimot kutilmoqda", ru: "Ожидается распределение" },
  "diqqat_talab_etadi": { uz: "Diqqat talab etadi", ru: "Требует внимания" },
  "bugun_yangilandi": { uz: "Bugun yangilandi", ru: "Обновлено сегодня" },
  "ta_korib_chiqilmoqda": { uz: "ta ko'rib chiqilmoqda", ru: "на рассмотрении" },
  "tasdiqlandi": { uz: "Tasdiqlandi", ru: "Одобрено" },
  "rad_etildi": { uz: "Rad etildi", ru: "Отказано" },
  "korilmoqda": { uz: "Ko'rilmoqda", ru: "Рассматривается" },
  
  // Navigation
  "uylar": { uz: "Uylar", ru: "Дома" },
  "fuqarolar": { uz: "Fuqarolar", ru: "Граждане" },
  "shartnomalar": { uz: "Shartnomalar", ru: "Договоры" },
  "monitoring": { uz: "Monitoring", ru: "Мониторинг" },
  "xarita": { uz: "Xarita", ru: "Карта" },
  "yer_uchastkalari": { uz: "Yer uchastkalari", ru: "Земельные участки" },
  "navbat": { uz: "Navbat", ru: "Очередь" },
  "ai_tahlil": { uz: "AI tahlil", ru: "Анализ ИИ" },
  "hisobotlar": { uz: "Hisobotlar", ru: "Отчёты" },
  "xabarnomalar": { uz: "Xabarnomalar", ru: "Уведомления" },
  "sozlamalar": { uz: "Sozlamalar", ru: "Настройки" },
  "amallar_tarixi": { uz: "Amallar tarixi", ru: "История действий" },
  "nazorat_paneli": { uz: "Nazorat paneli", ru: "Панель контроля" },
  "yakunlangan_ishlar": { uz: "Yakunlangan ishlar", ru: "Завершённые дела" },
  "chiqish": { uz: "Chiqish", ru: "Выход" },
  "asosiy": { uz: "Asosiy", ru: "Основное" },
  
  // Uylar page
  "uylar_boshqaruvi": { uz: "Uylar boshqaruvi", ru: "Управление домами" },
  "jiloy_va_nejiloy": { uz: "Samarqand shahar hokimligi — turar joy va noturar joy obyektlarni boshqaring", ru: "Хокимият города Самарканда — управление жилыми и нежилыми объектами" },
  "yangi_uy": { uz: "Yangi uy", ru: "Новый дом" },
  "export": { uz: "Export", ru: "Экспорт" },
  // Add more translations as needed
  "login": { uz: "Kirish", ru: "Вход" },
  "tizimga_kirish": { uz: "Tizimga kirish", ru: "Вход в систему" },
  "platformasi": { uz: "platformasi", ru: "платформа" },
  "foydalanuvchi_nomi": { uz: "Foydalanuvchi nomi", ru: "Имя пользователя" },
  "parol": { uz: "Parol", ru: "Пароль" },
  "parolni_kiriting": { uz: "Parolni kiriting", ru: "Введите пароль" },
  "kirish": { uz: "Kirish", ru: "Войти" },
  "login_xato": { uz: "Login yoki parol xato", ru: "Неверный логин или пароль" },
  "sinov_loginlar": { uz: "Sinov loginlar", ru: "Тестовые логины" },
  "login_banner": { uz: "Ijtimoiy uy ajratish tizimi", ru: "Система распределения социального жилья" },
  "qidirish": { uz: "Qidirish", ru: "Поиск" },
  "qidirish_ariza": { uz: "Ariza bo'yicha qidirish", ru: "Поиск по заявлению" },
  "qidirish_fuqaro": { uz: "Fuqaro bo'yicha qidirish", ru: "Поиск по гражданину" },
  "barchasi": { uz: "Barchasi", ru: "Все" },
  "barcha_arizalar": { uz: "Barcha arizalar", ru: "Все заявления" },
  "fuqarolar_royxati": { uz: "Fuqarolar ro'yxati", ru: "Список граждан" },
  "yangi_ariza": { uz: "Yangi ariza", ru: "Новое заявление" },
  "yangi_fuqaro": { uz: "Yangi fuqaro", ru: "Новый гражданин" },
  "tahrirlash": { uz: "Tahrirlash", ru: "Редактировать" },
  "yakunlash": { uz: "Yakunlash", ru: "Завершить" },
  "yakunlandi": { uz: "yakunlandi", ru: "завершено" },
  "ochirish": { uz: "O'chirish", ru: "Удалить" },
  "malumotlar_yuklandi": { uz: "Ma'lumotlar yuklandi", ru: "Данные загружены" },
  "barcha_tumanlar": { uz: "Barcha tumanlar", ru: "Все районы" },
  "fuqaro": { uz: "Fuqaro", ru: "Гражданин" },
  "turi": { uz: "Turi", ru: "Тип" },
  "holat": { uz: "Holat", ru: "Статус" },
  "izoh": { uz: "Izoh", ru: "Примечание" },
  "ta_ariza": { uz: "ta ariza", ru: "заявлений" },
  "xonalar": { uz: "Xonalar", ru: "Комнаты" },
  "maydon": { uz: "Maydon", ru: "Площадь" },
  "egasi": { uz: "Egasi", ru: "Владелец" },
  "muddat": { uz: "Muddat", ru: "Срок" },
  "jiloy": { uz: "Jiloy", ru: "Жилое" },
  "nejiloy": { uz: "Nejiloy", ru: "Нежилое" },
  "band": { uz: "Band", ru: "Занято" },
  "bosh": { uz: "Bo'sh", ru: "Свободно" },
  "royxat": { uz: "Ro'yxat", ru: "Список" },
  "kanban": { uz: "Kanban", ru: "Канбан" },
  "export_pdf": { uz: "PDF yuklash", ru: "Скачать PDF" },
  "uy_joy_dashboard": { uz: "Uy-joy bo'limi", ru: "Отдел жилья" },
  "ayollar_dashboard": { uz: "Ayollar bo'limi", ru: "Отдел по делам женщин" },
  "himoyada": { uz: "Himoyada", ru: "Под защитой" },
  "tizim_holati": { uz: "Tizim holati", ru: "Состояние системы" },
  "bugungi_ozgarishlar": { uz: "Bugungi o'zgarishlar", ru: "Сегодняшние изменения" },
  "yangi_malumotlar": { uz: "Yangi ma'lumotlar", ru: "Новые данные" },
  "faol_foydalanuvchilar": { uz: "Faol foydalanuvchilar", ru: "Активные пользователи" },
};

export const useLanguageStore = create<{
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}>()(
  persist(
    (set, get) => ({
      lang: "uz",
      setLang: (lang: Lang) => set({ lang }),
      t: (key: string) => {
        const { lang } = get();
        return translations[key]?.[lang] || key;
      },
    }),
    {
      name: 'language-storage',
    }
  )
)