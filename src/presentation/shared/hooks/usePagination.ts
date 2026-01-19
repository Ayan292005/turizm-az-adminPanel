import { validateNumberParam } from '@business/utils/validateNumberParam';
import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

type UsePaginationProps = {
  totalPages: number;
  loop: boolean;
};

type UsePaginationReturn = {
  nextPage: () => void;
  prevPage: () => void;
  setPage: (page: number) => void;
  currentPage: number;
};

function usePagination({ totalPages, loop }: UsePaginationProps): UsePaginationReturn {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = searchParams.get('page');
  const validatedCurrentPage = validateNumberParam(currentPage, 1);
  const nextPage = useCallback(() => {
    if (validatedCurrentPage === totalPages && loop) {
      const newSearchParams = new URLSearchParams();
      newSearchParams.set('page', `${1}`);
      setSearchParams(newSearchParams);
      return;
    }
    const newSearchParams = new URLSearchParams();
    newSearchParams.set('page', `${validatedCurrentPage + 1}`);
    setSearchParams(newSearchParams);
  }, [validatedCurrentPage, totalPages, loop, setSearchParams]);

  const prevPage = useCallback(() => {
    if (validatedCurrentPage === 1 && loop) {
      const newSearchParams = new URLSearchParams();
      newSearchParams.set('page', `${totalPages}`);
      setSearchParams(newSearchParams);
    }
    const newSearchParams = new URLSearchParams();
    newSearchParams.set('page', `${validatedCurrentPage - 1}`);
    setSearchParams(newSearchParams);
  }, [validatedCurrentPage, loop, setSearchParams, totalPages]);

  const setPage = useCallback(
    (page: number) => {
      if (page > 0 && page <= totalPages) {
        const newSearchParams = new URLSearchParams();
        newSearchParams.set('page', `${page}`);
        setSearchParams(newSearchParams);
      }
    },
    [setSearchParams, totalPages],
  );
  return {
    nextPage,
    setPage,
    prevPage,
    currentPage: validatedCurrentPage,
  };
}

export default usePagination;
