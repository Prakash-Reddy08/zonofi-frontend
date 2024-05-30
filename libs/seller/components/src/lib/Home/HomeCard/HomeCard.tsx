import React, {
  ReactElement,
  ReactNode,
  useContext,
  useRef,
  useState,
} from 'react';
import './HomeCard.scss';
import { ThemeContext, colors } from '@zonofi/shared';
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import moment from 'moment';
import Popup from 'reactjs-popup';
import { Modal } from 'react-bootstrap';

export const HomeCard: React.FC<{
  children: ReactNode | ReactElement;
  title: string;
  showDateSelection?: boolean;
}> = ({ children, title, showDateSelection = false }) => {
  const { theme } = useContext(ThemeContext);

  const ref = useRef(undefined) as any;
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [isVisible, setIsVisible] = useState(true);

  const [selectionRange, setSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
    key: 'selection',
  });

  const openSearch = () => {
    if (ref && ref?.current) {
      console.log('ref?.current: ', ref?.current);
      const rect = ref.current.getBoundingClientRect();
      const imageBottom = rect.bottom + 30;
      const isVisible = imageBottom < window.innerHeight;
      setIsVisible(isVisible);
      setPosition({ top: rect.top, left: rect.left });
    }
    setOpen(true);
  };

  return (
    <div className="home-card">
      <div className="home-card-header">
        <span
          className="home-card-title"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {title}
        </span>
        {showDateSelection ? (
          <div className="home-card-date-range-root">
            <div
              onClick={openSearch}
              ref={ref}
              className="home-card-date-range-btn"
              style={{
                ...theme.fontConfig.regular,
              }}
            >
              {`${selectionRange?.startDate?.toDateString()} - ${selectionRange?.endDate?.toDateString()}`}
            </div>
            <Modal
              show={open}
              onHide={() => setOpen(false)}
              fullscreen
              centered
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 99,
              }}
            >
              <div
                className={`home-card-date-range-popup`}
                style={{
                  top: isVisible ? position.top + 30 : 'initial',
                  bottom: isVisible
                    ? 'initial'
                    : window.innerHeight - position.top + 5,
                  left: position.left - 500,
                }}
              >
                <DateRangePicker
                  onChange={(item) => console.log(item)}
                  showMonthAndYearPickers={false}
                  ranges={[selectionRange]}
                  direction="horizontal"
                  moveRangeOnFirstSelection={false}
                  months={2}
                  showDateDisplay={false}
                  fixedHeight={true}
                  rangeColors={[
                    theme.enableEdit
                      ? colors.venetianRed.color
                      : colors.steelBlue.color,
                  ]}
                  showPreview={false}
                  color={theme.primary}
                />
              </div>
            </Modal>
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
};
