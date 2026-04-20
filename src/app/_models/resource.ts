export class Resource {
    id: number;
    // Names (multilingual)
    name: string;
    name_fr: string;
    name_es: string;
    name_pt: string;
    name_ko: string;
    name_ar: string;
    // Labels (multilingual - optional)
    label_en: string;
    label_fr: string;
    label_es: string;
    label_pt: string;
    label_ko: string;
    label_ar: string;
    year: string;
    // Single shared link for all languages
    resources_link: string;
    order: number;
}
