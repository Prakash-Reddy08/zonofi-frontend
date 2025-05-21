const testForm = {
  pages: [
    {
      name: 'page1',
      elements: [
        {
          type: 'text',
          name: 'question1',
          title: 'Hi, what is your name?',
        },
        {
          type: 'text',
          name: 'question2',
          title: 'What is your DOB?',
          inputType: 'date',
        },
        {
          type: 'radiogroup',
          name: 'question6',
          title: 'What is your gender?',
          choices: [
            {
              value: 'Item 1',
              text: 'Male',
            },
            {
              value: 'Item 2',
              text: 'Female',
            },
            {
              value: 'Item 3',
              text: 'Other',
            },
          ],
        },
        {
          type: 'dropdown',
          name: 'question3',
          title: 'Where are you from (Birth place) ?',
          choices: [
            {
              value: 'Item 1',
              text: 'Hyderabad',
            },
            {
              value: 'Item 2',
              text: 'Vizag',
            },
            {
              value: 'Item 3',
              text: 'Guntur',
            },
            {
              value: 'Item 4',
              text: 'Secunderabad',
            },
            {
              value: 'Item 5',
              text: 'North India',
            },
          ],
        },
        {
          type: 'text',
          name: 'question4',
          title: 'What are your hobbies?',
        },
        {
          type: 'text',
          name: 'question5',
          title: 'What is your favourite food?',
        },
      ],
    },
  ],
  headerView: 'advanced',
};

export default testForm;
