import PropertyCard from './PropertyCard';

export default function PropertyGrid({ properties, className = '' }) {
  return (
    <div className={`property-grid ${className}`}>
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}
