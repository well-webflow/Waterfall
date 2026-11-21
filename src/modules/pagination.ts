import {
  ATTR_PAGINATION_LOCK_CLASS,
  ATTR_PAGINATION_CLICKABLE,
  ATTR_PAGINATION_CLICKABLE_CLASS,
  ATTR_PAGINATION_CURRENT_CLASS,
  ATTR_PAGINATION_DYNAMIC_BULLETS,
  ATTR_PAGINATION_DYNAMIC_MAIN_BULLETS,
  ATTR_PAGINATION_ENABLED,
  ATTR_PAGINATION_HIDDEN_CLASS,
  ATTR_PAGINATION_HIDE_ON_CLICK,
  ATTR_PAGINATION_HORIZONTAL_CLASS,
  ATTR_PAGINATION_MODIFIER_CLASS,
  ATTR_PAGINATION_PAGINATION_DISABLED_CLASS,
  ATTR_PAGINATION_PROGRESSBAR_FILL_CLASS,
  ATTR_PAGINATION_PROGRESSBAR_OPPOSITE,
  ATTR_PAGINATION_PROGRESSBAR_OPPOSITE_CLASS,
  ATTR_PAGINATION_TOTAL_CLASS,
  ATTR_PAGINATION_TYPE,
  ATTR_PAGINATION_VERTICAL_CLASS,
} from "lib/attributes";
import { getDonatedClasses, getUniqueClasses, parseBoolean, parseNumber, parseString } from "../util";
import { ATTR_WATERFALL_ELEMENT, EL_PAGINATION, EL_PAGINATION_BULLET, EL_PAGINATION_BULLET_ACTIVE } from "lib/elements";
import { SwiperOptions } from "swiper/types";

// What the bullet template elements donated, kept on the slider itself. Swiper replaces the
// pagination container's contents the moment it renders, taking those templates with it, so
// anything that configures the same slider a second time would find nothing and drop back to
// Swiper's own classes without a word. A plain string key rather than a symbol: a second copy of
// the library on the page has its own module scope, but it shares this DOM node.
interface BulletDonation {
  bulletClass?: string;
  bulletActiveClass?: string;
  bulletElement?: string;
}
type DonationHost = HTMLElement & { __waterfallBulletDonation?: BulletDonation };

// Swiper adds the active class and takes it off again on every update, so whatever is donated has
// to be the active element's own addition - not the classes it shares with a resting bullet, which
// would then be stripped off the bullets it is meant to decorate.
function donatedActiveClass(bullet: HTMLElement | null, activeBullet: HTMLElement | null): string | undefined {
  if (!activeBullet) return undefined;

  if (!bullet) {
    console.warn(
      `[PAGINATION] "${EL_PAGINATION_BULLET_ACTIVE}" needs a "${EL_PAGINATION_BULLET}" beside it to tell the active class apart from a bullet's ordinary classes. Ignoring it.`,
      activeBullet,
    );
    return undefined;
  }

  const added = getUniqueClasses(activeBullet, bullet);
  if (!added) return undefined;

  // Swiper builds "-main" / "-prev" / "-next" variants by sticking a suffix on the end of this
  // string and then splitting it on spaces, so a second class would survive as its own token and
  // be removed from every bullet. One class only.
  if (added.includes(" ")) {
    console.warn(
      `[PAGINATION] "${EL_PAGINATION_BULLET_ACTIVE}" adds more than one class ("${added}") on top of "${EL_PAGINATION_BULLET}", and only one is supported. Ignoring it - give the active element exactly one class the resting one does not have.`,
      activeBullet,
    );
    return undefined;
  }

  return added;
}

function bulletDonation(element: HTMLElement): BulletDonation {
  const host = element as DonationHost;
  const cached = host.__waterfallBulletDonation;
  if (cached) return cached;

  const bullet = element.querySelector<HTMLElement>(`[${ATTR_WATERFALL_ELEMENT}=${EL_PAGINATION_BULLET}]`);
  const activeBullet = element.querySelector<HTMLElement>(`[${ATTR_WATERFALL_ELEMENT}=${EL_PAGINATION_BULLET_ACTIVE}]`);

  const donation: BulletDonation = {
    bulletClass: getDonatedClasses(bullet),
    bulletActiveClass: donatedActiveClass(bullet, activeBullet),
    bulletElement: bullet?.tagName?.toLowerCase(),
  };

  host.__waterfallBulletDonation = donation;
  return donation;
}

export function paginationConfig(config: SwiperOptions, element: HTMLElement) {
  const paginationEl = element.querySelector<HTMLElement>(`[${ATTR_WATERFALL_ELEMENT}=${EL_PAGINATION}]`);
  if (!paginationEl) return;

  const paginationType = parseString(element, ATTR_PAGINATION_TYPE);

  const donated = bulletDonation(element);

  config.pagination = {
    bulletActiveClass: donated.bulletActiveClass,
    bulletClass: donated.bulletClass,
    bulletElement: donated.bulletElement || "span",
    clickable: parseBoolean(element, ATTR_PAGINATION_CLICKABLE, false),
    clickableClass: parseString(element, ATTR_PAGINATION_CLICKABLE_CLASS, "swiper-pagination-clickable"),
    currentClass: parseString(element, ATTR_PAGINATION_CURRENT_CLASS, "swiper-pagination-current"),
    dynamicBullets: parseBoolean(element, ATTR_PAGINATION_DYNAMIC_BULLETS, false),
    dynamicMainBullets: parseNumber(element, ATTR_PAGINATION_DYNAMIC_MAIN_BULLETS, 1),
    el: paginationEl || null,
    enabled: parseBoolean(element, ATTR_PAGINATION_ENABLED),
    hiddenClass: parseString(element, ATTR_PAGINATION_HIDDEN_CLASS, "swiper-pagination-hidden"),
    hideOnClick: parseBoolean(element, ATTR_PAGINATION_HIDE_ON_CLICK, true),
    horizontalClass: parseString(element, ATTR_PAGINATION_HORIZONTAL_CLASS, "swiper-pagination-horizontal"),
    lockClass: parseString(element, ATTR_PAGINATION_LOCK_CLASS, "swiper-pagination-lock"),
    modifierClass: parseString(element, ATTR_PAGINATION_MODIFIER_CLASS, "swiper-pagination-"),
    paginationDisabledClass: parseString(
      element,
      ATTR_PAGINATION_PAGINATION_DISABLED_CLASS,
      "swiper-pagination-disabled",
    ),
    progressbarFillClass: parseString(
      element,
      ATTR_PAGINATION_PROGRESSBAR_FILL_CLASS,
      "swiper-pagination-progressbar-fill",
    ),
    progressbarOpposite: parseBoolean(element, ATTR_PAGINATION_PROGRESSBAR_OPPOSITE, false),
    progressbarOppositeClass: parseString(
      element,
      ATTR_PAGINATION_PROGRESSBAR_OPPOSITE_CLASS,
      "swiper-pagination-progressbar-opposite",
    ),
    renderBullet: customRenderBullet(),
    totalClass: parseString(element, ATTR_PAGINATION_TOTAL_CLASS, "swiper-pagination-total"),
    type: getPaginationType(),
    verticalClass: parseString(element, ATTR_PAGINATION_VERTICAL_CLASS, "swiper-pagination-vertical"),
  };

  function customRenderBullet() {
    if (paginationType === "numberBullets") {
      return (index: number, className: string) => `<span class="${className}">${index + 1}</span>`;
    }
    if (paginationType === "bullets") {
      return (index: number, className: string) => `<span class="${className}"></span>`;
    }
    return undefined;
  }

  function getPaginationType() {
    if (paginationType === "numberBullets" || paginationType === "bullets") return "bullets";
    if (paginationType === "fraction") return "fraction";
    if (paginationType === "progressbar") return "progressbar";
    if (paginationType === "custom") return "custom";
    return "bullets"; // default
  }
}
