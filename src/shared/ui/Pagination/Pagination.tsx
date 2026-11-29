import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../Button/Button';
import './Pagination.scss';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className="pagination" aria-label="Навігація сторінками">
      <Button
        variant="outline"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        leftIcon={<ChevronLeft size={16} />}
      >
        Назад
      </Button>

      <div className="pagination__pages">
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            className={`pagination__page ${page === currentPage ? 'pagination__page--active' : ''}`}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
          >
            {page}
          </button>
        ))}
      </div>

      <Button
        variant="outline"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Далі <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
