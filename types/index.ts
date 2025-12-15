import { Dispatch, ElementType, SetStateAction, SVGProps } from "react";

export type Section =
   | "hero"
   | "about"
   | "features"
   | "bonuses"
   | "roadmap"
   | "contact"
   | "whitepaper";

export type SetState<T> = Dispatch<SetStateAction<T>>;

export type NavLink = {
   title: string;
   href: string;
   sectionName?: Section;
};

export type KeyFeature = {
   title: string;
   subTitle?: string;
   description: string;
   icon: ElementType<SVGProps<SVGSVGElement>>;
};

export type HowToBuyItem = {
   icon: ElementType<SVGProps<SVGSVGElement>>;
   title: string;
   description: string;
};

export type SocialLink = {
   link: string;
   name: string;
   icon: ElementType<SVGProps<SVGSVGElement>>;
};

export type PriceStep = {
   label: string;
   price: number;
   discription: string;
   startDate: string;
   endDate: string;
};
