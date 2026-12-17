import { useEffect } from 'react';

export default function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | StorEdge Solutions`;
    return () => {
      document.title =
        'StorEdge Solutions | Warehousing & Logistics in Maharashtra, India';
    };
  }, [title]);
}
