import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './payment-modal-carousel.scss';

interface Feature {
  icon: string;
  title: string;
  description?: string;
}
interface FeaturesCarouselProps {
  features: Feature[];
}
const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  autoplaySpeed: 4000,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  draggable: false,
  initialSlide: 0,
  responsive: [
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const FeaturesCarousel: React.FC<FeaturesCarouselProps> = ({ features }) => {
  return (
    <div className="getSlider">
      <Slider {...settings}>
        {features.map((item, index) => (
          <ul key={index} className="slide-item">
            <li>
              <span className="icon">
                <img src={item.icon} alt={item.title} width={32} />
              </span>
              <span className="primary-font-regular"> {item.title} </span>
            </li>
          </ul>
        ))}
      </Slider>
    </div>
  );
};

// import React from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// // Mock feature type and data (replace with your actual imports)

// // Mock SHARED_PNGS - replace with your actual imports

// const FeaturesCarousel: React.FC<FeaturesCarouselProps> = ({ features }) => {
//   const [currentStartIndex, setCurrentStartIndex] = React.useState(0);
//   const featuresPerSlide = 3;

//   const nextSlide = () => {
//     setCurrentStartIndex((prev) => (prev + 1) % features.length);
//   };

//   const prevSlide = () => {
//     setCurrentStartIndex(
//       (prev) => (prev - 1 + features.length) % features.length
//     );
//   };

//   const goToSlide = (index: number) => {
//     setCurrentStartIndex(index);
//   };

//   // Get current 3 features to display with wrapping
//   const getCurrentFeatures = () => {
//     const result = [];
//     for (let i = 0; i < featuresPerSlide; i++) {
//       const featureIndex = (currentStartIndex + i) % features.length;
//       result.push({
//         ...features[featureIndex],
//         originalIndex: featureIndex,
//       });
//     }
//     return result;
//   };

//   return (
//     <div
//       style={{
//         width: '100%',
//         maxWidth: '1200px',
//         margin: '0 auto',
//         padding: '0 16px',
//       }}
//     >
//       <div className="features-section">
//         <h3 className="primary-font-bold">What you get!</h3>

//         <div style={{ position: 'relative' }}>
//           {/* Main carousel container */}
//           <div style={{ overflow: 'hidden', borderRadius: '8px' }}>
//             <div className="features-grid">
//               {getCurrentFeatures().map((feature, index) => (
//                 <div
//                   key={`${feature.originalIndex}-${currentStartIndex}`}
//                   className="feature-item"
//                   style={{
//                     opacity: 1,
//                     transform: 'translateX(0)',
//                     transition: 'all 0.3s ease-in-out',
//                   }}
//                 >
//                   <img
//                     className="feature-icon"
//                     width={32}
//                     src={feature.icon}
//                     alt=""
//                   />
//                   <div
//                     style={{
//                       display: 'flex',
//                       flexDirection: 'column',
//                       gap: '4px',
//                     }}
//                   >
//                     <span className="primary-font-semibold">
//                       {feature.title}
//                     </span>
//                     {feature.description && (
//                       <span className="primary-font-regular">
//                         {feature.description}
//                       </span>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Navigation arrows */}
//           <button
//             onClick={prevSlide}
//             style={{
//               position: 'absolute',
//               left: '-30px',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               padding: '12px',
//               backgroundColor: 'white',
//               borderRadius: '50%',
//               border: 'none',
//               boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               zIndex: 10,
//               transition: 'all 0.2s ease',
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
//               e.currentTarget.style.backgroundColor = '#f8f9fa';
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
//               e.currentTarget.style.backgroundColor = 'white';
//             }}
//           >
//             <ChevronLeft size={24} color="#374151" />
//           </button>

//           <button
//             onClick={nextSlide}
//             style={{
//               position: 'absolute',
//               right: '-30px',
//               top: '50%',
//               transform: 'translateY(-50%)',
//               padding: '12px',
//               backgroundColor: 'white',
//               borderRadius: '50%',
//               border: 'none',
//               boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
//               cursor: 'pointer',
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//               zIndex: 10,
//               transition: 'all 0.2s ease',
//             }}
//             onMouseEnter={(e) => {
//               e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
//               e.currentTarget.style.backgroundColor = '#f8f9fa';
//             }}
//             onMouseLeave={(e) => {
//               e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
//               e.currentTarget.style.backgroundColor = 'white';
//             }}
//           >
//             <ChevronRight size={24} color="#374151" />
//           </button>
//         </div>

//         {/* Dots indicator */}
//         <div
//           style={{
//             display: 'flex',
//             justifyContent: 'center',
//             marginTop: '24px',
//             gap: '8px',
//           }}
//         >
//           {features.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => goToSlide(index)}
//               style={{
//                 width: '12px',
//                 height: '12px',
//                 borderRadius: '50%',
//                 border: 'none',
//                 backgroundColor:
//                   index === currentStartIndex ? '#3b82f6' : '#d1d5db',
//                 cursor: 'pointer',
//                 transition: 'all 0.2s',
//                 transform:
//                   index === currentStartIndex ? 'scale(1.1)' : 'scale(1)',
//               }}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

export default FeaturesCarousel;
