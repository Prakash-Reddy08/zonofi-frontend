import {
  useRef,
  useEffect,
  useState,
  MutableRefObject,
  MouseEvent,
} from 'react';

export const useOuterClick = (
  callback: (e: MouseEvent) => unknown
): MutableRefObject<HTMLDivElement> => {
  const callbackRef = useRef<(e: MouseEvent) => unknown>();
  const innerRef = useRef<HTMLDivElement>();

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    const handleClick = (e) => {
      if (
        innerRef.current &&
        callbackRef.current &&
        !innerRef.current.contains(e.target)
      )
        callbackRef.current(e);
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return innerRef;
};

export const useIntersectionObserver = (
  elementRef: MutableRefObject<Element>,
  observerParams?: IntersectionObserverInit
): IntersectionObserverEntry | null => {
  const [entry, setEntry] = useState<IntersectionObserverEntry>(null);

  const updateEntry = ([entry]: IntersectionObserverEntry[]): void => {
    setEntry(entry);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(updateEntry, observerParams);
    if (elementRef?.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elementRef, JSON.stringify(observerParams)]);

  return entry;
};

export const useMutationObserver = (
  elementRef: MutableRefObject<Element>,
  observerParams?: MutationObserverInit
): MutationRecord => {
  const [entry, setEntry] = useState<MutationRecord>();

  const updateEntry = ([entry]: MutationRecord[]): void => {
    setEntry(entry);
  };

  useEffect(() => {
    const observer = new MutationObserver(updateEntry);
    if (elementRef?.current)
      observer.observe(elementRef.current, observerParams);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elementRef, JSON.stringify(observerParams)]);

  return entry;
};

export const useResizeObserver = (
  elementRef: MutableRefObject<Element>
): ResizeObserverEntry => {
  const [entry, setEntry] = useState<ResizeObserverEntry>();

  const updateEntry = ([entry]: ResizeObserverEntry[]): void => {
    setEntry(entry);
  };

  useEffect(() => {
    const observer = new ResizeObserver(updateEntry);
    if (elementRef?.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [elementRef]);

  return entry;
};

export const displayDateTime = (timestamp: string) => {
  const dateTime = new Date(parseInt(timestamp) / 10000);
  const dt = dateTime.toISOString();
  const date = new Date(dt);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);

  const isToday =
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear();

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  let formattedDate;

  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  };

  const dateOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: '2-digit',
  };

  if (isToday || isYesterday) {
    formattedDate =
      (isToday ? 'Today at ' : 'Yesterday at ') +
      date.toLocaleString('en-US', timeOptions);
  } else {
    formattedDate = `${date.toLocaleString(
      'en-US',
      dateOptions
    )} at ${date.toLocaleString('en-US', timeOptions)}`;
  }
  return formattedDate;
};
