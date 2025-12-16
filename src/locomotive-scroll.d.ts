// src/locomotive-scroll.d.ts
declare module 'locomotive-scroll' {
  export interface ILocomotiveScrollOptions {
    el?: HTMLElement;
    name?: string;
    offset?: number | string[];
    repeat?: boolean;
    smooth?: boolean;
    direction?: 'vertical' | 'horizontal';
    lerp?: number;
    class?: string;
    initClass?: string;
    reloadOnContextChange?: boolean;
    aria?: any;
    touchMultiplier?: number;
    smoothMobile?: boolean;
    multiplier?: number;
    smartphone?: {
      smooth?: boolean;
      direction?: 'vertical' | 'horizontal';
    };
    tablet?: {
      smooth?: boolean;
      direction?: 'vertical' | 'horizontal';
    };
  }

  export default class LocomotiveScroll {
    constructor(options?: ILocomotiveScrollOptions);
    init(): void;
    update(): void;
    destroy(): void;
    on(event: string, callback: (args?: any) => void): void;
    scrollTo(
      target: string | HTMLElement | number,
      options?: {
        offset?: number;
        callback?: () => void;
        duration?: number;
        disableLerp?: boolean;
      }
    ): void;
    scroll: {
      instance: {
        scroll: {
          x: number;
          y: number;
        };
      };
    };
  }
}