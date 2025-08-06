import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Mock feature type and data (replace with your actual imports)
interface Feature {
  icon: string;
  title: string;
  description?: string;
}

// Mock SHARED_PNGS - replace with your actual imports

interface FeatureCarouselProps {
  features: Feature[];
}

const FeaturesCarousel: React.FC<FeatureCarouselProps> = ({ features }) => {
  const [currentStartIndex, setCurrentStartIndex] = React.useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const autoScrollInterval = 3000; // 3 seconds

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentStartIndex((prev) => (prev + 1) % features.length);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentStartIndex(
      (prev) => (prev - 1 + features.length) % features.length
    );
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentStartIndex(index);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const handleManualNavigation = (action: () => void) => {
    setIsAutoScrolling(false);
    action();
    // Resume auto-scroll after 5 seconds of inactivity
    setTimeout(() => setIsAutoScrolling(true), 5000);
  };

  // Auto-scroll effect
  // Auto-scroll effect
  React.useEffect(() => {
    if (!isAutoScrolling || isTransitioning) return undefined;

    const intervalId = setInterval(() => {
      setCurrentStartIndex((prev) => (prev + 1) % features.length);
    }, autoScrollInterval);

    return () => clearInterval(intervalId);
  }, [isAutoScrolling, isTransitioning, autoScrollInterval]);

  // Pause auto-scroll on hover
  const handleMouseEnter = () => {
    setIsAutoScrolling(false);
  };

  const handleMouseLeave = () => {
    setIsAutoScrolling(true);
  };

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 16px',
      }}
    >
      <div className="features-section">
        <h3 className="primary-font-bold">What you get!</h3>

        <div
          style={{ position: 'relative', margin: '0 60px' }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Main carousel container */}
          <div style={{ overflow: 'hidden', borderRadius: '8px' }}>
            <div
              className="features-grid"
              style={{
                transform: `translateX(-${currentStartIndex * (100 / 3)}%)`,
                transition:
                  'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                width: `${features.length * (100 / 3)}%`,
                display: 'flex',
                gap: '16px',
              }}
            >
              {/* Create extended array for smooth infinite scroll */}
              {[...features, ...features, ...features].map((feature, index) => {
                const originalIndex = index % features.length;
                return (
                  <div
                    key={`${originalIndex}-${index}`}
                    className="feature-item"
                    style={{
                      width: '16%',
                      flexShrink: 0,
                    }}
                  >
                    <img
                      className="feature-icon"
                      width={32}
                      src={feature.icon}
                      alt=""
                    />
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px',
                      }}
                    >
                      <span className="primary-font-semibold">
                        {feature.title}
                      </span>
                      {feature.description && (
                        <span className="primary-font-regular">
                          {feature.description}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => handleManualNavigation(prevSlide)}
            style={{
              position: 'absolute',
              left: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '12px',
              backgroundColor: 'white',
              borderRadius: '50%',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              transition: 'all 0.2s ease',
              opacity: isTransitioning ? 0.5 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isTransitioning) {
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                e.currentTarget.style.backgroundColor = '#f8f9fa';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              e.currentTarget.style.backgroundColor = 'white';
            }}
            disabled={isTransitioning}
          >
            <ChevronLeft size={24} color="#374151" />
          </button>

          <button
            onClick={() => handleManualNavigation(nextSlide)}
            style={{
              position: 'absolute',
              right: '-60px',
              top: '50%',
              transform: 'translateY(-50%)',
              padding: '12px',
              backgroundColor: 'white',
              borderRadius: '50%',
              border: 'none',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              transition: 'all 0.2s ease',
              opacity: isTransitioning ? 0.5 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isTransitioning) {
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                e.currentTarget.style.backgroundColor = '#f8f9fa';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
              e.currentTarget.style.backgroundColor = 'white';
            }}
            disabled={isTransitioning}
          >
            <ChevronRight size={24} color="#374151" />
          </button>
        </div>

        {/* Dots indicator */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginTop: '24px',
            gap: '8px',
          }}
        >
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => handleManualNavigation(() => goToSlide(index))}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor:
                  index === currentStartIndex ? '#3b82f6' : '#d1d5db',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                transform:
                  index === currentStartIndex ? 'scale(1.2)' : 'scale(1)',
                opacity: isTransitioning ? 0.5 : 1,
              }}
              disabled={isTransitioning}
            />
          ))}
        </div>

        {/* Auto-scroll indicator */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '16px',
            fontSize: '12px',
            color: '#9ca3af',
          }}
        >
          {isAutoScrolling ? (
            <>
              <span style={{ display: 'inline-block', marginRight: '8px' }}>
                ●
              </span>
              Auto-scrolling every 3s • Hover to pause
            </>
          ) : (
            <>
              <span style={{ display: 'inline-block', marginRight: '8px' }}>
                ⏸
              </span>
              Auto-scroll paused • Will resume in 5s
            </>
          )}
        </div>

        {/* Current position info */}
        <div
          style={{
            textAlign: 'center',
            marginTop: '8px',
            fontSize: '14px',
            color: '#6b7280',
          }}
        >
          Starting from feature {currentStartIndex + 1} of {features.length}
        </div>
      </div>

      {/* Add the CSS styles */}
    </div>
  );
};

export default FeaturesCarousel;
