export interface Social {
  label: string;
  href: string;
  icon: string;
}

export interface Contacts {
  phone: string;
  /** Номер без пробелов и дефисов для href="tel:" */
  phoneClean: string;
  mapUrl: string;
  address: string;
}

/** Часы работы: день и время */
export interface WorkingHours {
  day: string;
  hours: string;
}

export const SITE = {
  name: "Barbershop",
  title: "Барбершоп «Бородинский»",
  description:
    "Барбершоп «Бородинский» — это профессиональное мужское пространство в центре города. Стрижки, бритьё, уход за бородой и усами.",
  lang: "ru",
  author: "HTML Academy",
  contacts: {
    phone: "+7 800 555-86-28",
    phoneClean: "+78005558628",
    mapUrl:
      "https://www.google.com/maps/place/%D0%BD%D0%B0%D0%B1.+P%D0%B5%D0%BA%D0%B8+%D0%9A%D0%B0%D1%80%D0%BF%D0%BE%D0%B2%D0%BA%D0%B8,+5+%D0%BA%D0%BE%D1%80%D0%BF%D1%83%D1%81+%D0%9F,+%D0%A1%D0%B0%D0%BD%D0%BA%D1%82-%D0%9F%D0%B5%D1%82%D0%B5%D1%80%D0%B1%D1%83%D1%80%D0%B3,+197022/@59.9683447,30.3151923,17z/data=!3m1!4b1!4m5!3m4!1s0x4696315bc4e8ce61:0x74d4f0cbfe1fd995!8m2!3d59.968342!4d30.317381",
    address: "Санкт-Петербург, набережная реки Карповки, 5, литера П.",
  } satisfies Contacts,
  workingHours: [
    { day: "пн—пт", hours: "с 10:00 до 22:00" },
    { day: "сб—вс", hours: "с 10:00 до 19:00" },
  ] satisfies WorkingHours[],
} as const;
