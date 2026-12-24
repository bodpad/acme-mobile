import en from './en.json';
import de from './de.json';
import fr from './fr.json';
import es from './es.json';

const TABLES = { en, de, fr, es };
let current = 'en';

export function setLanguage(lang) {
  if (TABLES[lang]) current = lang;
}

export function t(key) {
  return TABLES[current][key] ?? en[key] ?? key;
}
