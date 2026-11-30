import { Heart } from 'lucide-react';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useLanguage } from '../../contexts/LanguageContext';

export default function FavoriteButton({ propertyId, className = '' }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { t } = useLanguage();
  const active = isFavorite(propertyId);

  return (
    <button
      type="button"
      className={`favorite-button ${active ? 'is-active' : ''} ${className}`}
      aria-label={active ? t('common.removeFromFavorites') : t('common.addToFavorites')}
      aria-pressed={active}
      title={active ? t('common.removeFromFavorites') : t('common.addToFavorites')}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(propertyId);
      }}
    >
      <Heart size={19} fill={active ? 'currentColor' : 'none'} strokeWidth={2} />
    </button>
  );
}
