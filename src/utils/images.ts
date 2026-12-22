import cafeJerusalem from '../assets/images/cafe_jerusalem.webp?inline';
import dessertsBakery from '../assets/images/desserts_bakery.webp?inline';
import einKeremVillage from '../assets/images/ein_kerem_village.webp?inline';
import firstStation from '../assets/images/first_station.webp?inline';
import gamesHangout from '../assets/images/games_hangout.webp?inline';
import gazelleValleyNature from '../assets/images/gazelle_valley_nature.webp?inline';
import heroJerusalem from '../assets/images/hero_jerusalem.webp?inline';
import israelMuseumCulture from '../assets/images/israel_museum_culture.webp?inline';
import jerusalemFood from '../assets/images/jerusalem_food.webp?inline';
import mahaneYehuda from '../assets/images/mahane_yehuda.webp?inline';
import shoppingMamilla from '../assets/images/shopping_mamilla.webp?inline';
import sportsSacher from '../assets/images/sports_sacher.webp?inline';
import studyLibrary from '../assets/images/study_library.webp?inline';
import yeminMosheRomantic from '../assets/images/yemin_moshe_romantic.webp?inline';

const IMAGE_MAP: Record<string, string> = {
  '/images/cafe_jerusalem.jpg': cafeJerusalem,
  '/images/desserts_bakery.jpg': dessertsBakery,
  '/images/ein_kerem_village.jpg': einKeremVillage,
  '/images/first_station.jpg': firstStation,
  '/images/games_hangout.jpg': gamesHangout,
  '/images/gazelle_valley_nature.jpg': gazelleValleyNature,
  '/images/hero_jerusalem.jpg': heroJerusalem,
  '/images/israel_museum_culture.jpg': israelMuseumCulture,
  '/images/jerusalem_food.jpg': jerusalemFood,
  '/images/mahane_yehuda.jpg': mahaneYehuda,
  '/images/shopping_mamilla.jpg': shoppingMamilla,
  '/images/sports_sacher.jpg': sportsSacher,
  '/images/study_library.jpg': studyLibrary,
  '/images/yemin_moshe_romantic.jpg': yeminMosheRomantic,
};

export function resolveActivityImage(path: string): string {
  return IMAGE_MAP[path] ?? heroJerusalem;
}
