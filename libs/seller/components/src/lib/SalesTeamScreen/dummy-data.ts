export const activitiydata = {
  data: [
    {
      date: 'Monday, 23 Sep 2024',
      teamMemberId: '12345',
      teamMemberName: 'ddd',
      visits: [
        {
          customer: {
            name: 'Nagarjuna Agri Tech Ltd',
            companyName: '',
            phone: '+91 63003 83896',
            location: 'Nagole, HYD',
          },
          visitTime: '04:23 PM',
          location: {
            latitude: 17.4624561,
            longitude: 78.3503435,
          },
          locationStatus: 'correct',
          activities: [
            {
              type: 'Order',
              time: '05:42 PM',
              order_id: '328238942834',
              sku_count: 10,
              amount: 39433,
            },
            {
              type: 'Payment',
              time: '06:10 PM',
              payment_mode: 'Credit Card',
              amount: 39433,
              transaction_id: 'TXN789123',
            },
          ],
        },
        {
          customer: {
            name: 'Arigato Universe Ltd',
            phone: '+91 63003 83896',
            location: 'Nagole, HYD',
          },
          visitTime: '03:46 PM',
          location: {
            latitude: 17.4624561,
            longitude: 78.3503435,
          },
          status: 'incorrect',
          activities: [
            {
              type: 'Order',
              time: '02:57 PM',
              orderId: '328238942834',
              skuCount: 10,
              amount: 39433,
            },
            {
              type: 'Payment',
              time: '03:20 PM',
              paymentMode: 'Cash',
              amount: 39433,
              transactionId: 'TXN789124',
            },
          ],
        },
      ],
    },
    {
      date: 'Tuesday, 24 Sep 2024',
      teamMemberId: '12345',
      teamMemberName: 'ddd',
      visits: [
        {
          customer: {
            name: 'Super Agro Pvt Ltd',
            companyName: 'dacda',
            phone: '+91 74001 12345',
            location: 'Miyapur, HYD',
          },
          visitTime: '03:50 PM',
          location: {
            latitude: 17.48,
            longitude: 78.38,
          },
          status: 'correct',
          activities: [
            {
              type: 'Order',
              time: '04:20 PM',
              orderId: '328238942835',
              skuCount: 8,
              amount: 32150,
            },
            {
              type: 'Payment',
              time: '04:45 PM',
              payment_mode: 'UPI',
              amount: 32150,
              transactionId: 'TXN789125',
            },
          ],
        },
      ],
    },
  ],
};
