import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { SHARED_SVGS } from '../assets';

export const driverObj = driver({
  showProgress: true,
  steps: [
    {
      element: '.product-screen-list-view',
      popover: {
        title: 'Review Product List',
        description: `
          <span class="primary-font-regular" style="font-size: 14px; line-height: 20px;">
            We added 5 example products for you to try. You can 
            <strong>tap on a product name to view details</strong> or tap on 
            <span style="display: inline-flex; align-items: center; justify-content: center; padding: 4px; border: 1px solid #D9D9D9; border-radius: 4px; margin: 0 4px;">
              <img src="${SHARED_SVGS.ThreeDotMenu}" width="16" height="16" />
            </span> 
            to edit their details.
          </span>
        `,
        align: 'start',
        side: 'top',
        nextBtnText: `
          <span class="primary-font-semibold" style="display: inline-flex; padding: 12px 16px; gap: 8px; align-items: center; justify-content: center; color: white; border-radius: 4px; background: #32A7E8;">
            Next <img src="${SHARED_SVGS.RightArrow}" width="16" height="16" />
          </span>
        `,
        showProgress: true,
      },
    },
  ],
});
