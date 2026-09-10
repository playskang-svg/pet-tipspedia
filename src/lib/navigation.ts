import React from 'react';

/**
 * 라이브러리 없이 쓰는 최소 라우터. pushState로 주소를 바꾸고,
 * 뒤로 가기(popstate)와 프로그램 이동(petpedia:navigate)을 모두 듣는다.
 */

const NAV_EVENT = 'petpedia:navigate';

export function navigate(path: string, options?: { replace?: boolean }) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname === path) return;
  if (options?.replace) {
    window.history.replaceState({}, '', path);
  } else {
    window.history.pushState({}, '', path);
  }
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function usePathname(): string {
  const [pathname, setPathname] = React.useState(() =>
    typeof window === 'undefined' ? '/' : window.location.pathname,
  );

  React.useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  return pathname;
}

/**
 * 내부 링크는 크롤러가 따라갈 수 있게 반드시 진짜 href를 갖고,
 * 사람이 누를 때만 전체 새로고침을 막는다.
 */
export function linkProps(path: string) {
  return {
    href: path,
    onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      navigate(path);
      window.scrollTo({ top: 0 });
    },
  };
}
