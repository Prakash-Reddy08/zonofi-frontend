import { v4 as uuidv4 } from 'uuid';

export const TextStyle = [
  {
    textEditVisible: true,
    fill: "#000",
    textX: 0,
    textY: 0,
    textYTextArea: 0,
    textXTextArea: 0,
    textValue: "Add Heading",
    fontSize: 24,
    fontFamily:"Arial",
    width: 200,
    y: 100,
    x: 100,
    zIndex: 344344,
    height: 32,
    fontStyle: "bold",
    align: "left",
    id: uuidv4() ,
    type: 'text',
  },
  {
    textEditVisible: false,
    fill: '#000',
    textX: 0,
    textY: 0,
    textYTextArea: 0,
    textXTextArea: 0,
    textValue: 'Add Body',
    fontSize: 20,
    fontFamily: 'Arial',
    width: 200,
    zIndex: 344344,
    y: 100,
    x: 100,
    height: 32,
    fontStyle: 'normal',
    align: 'left',
    id: uuidv4(),
    type: 'text',
  },
  {
    textEditVisible: false,
    fill: '#000',
    textX: 0,
    textY: 0,
    textYTextArea: 0,
    textXTextArea: 0,
    textValue: 'Add Sub Text',
    fontSize: 16,
    fontFamily: 'Arial',
    zIndex: 344344,
    width: 200,
    y: 100,
    x: 100,
    height: 30,
    fontStyle: 'normal',
    align: 'left',
    id: uuidv4(),
    type: 'text',
  },
];

export const reSizeList = [
  {
    type: 'Instagram Post',
    width: 1080,
    height: 1080,
    percentage: 56,
    icon: 'instagram'
  },
  {
      type: 'Instagram Story',
      width: 1080,
      height: 1920,
      percentage: 31,
      icon: 'instagram'
  },
  {
      type: 'Instagram Ad',
      width: 1080,
      height: 1080,
      percentage: 56,
      icon: 'instagram'
  },
  {
      type: 'Instagram Post',
      width: 1080,
      height: 1080,
      percentage: 56,
      icon: 'instagram'
    },
    {
      type: 'Facebook Post',
      width: 940,
      height: 788,
      percentage: 76,
      icon: 'facebook'
    },
    {
      type: 'Facebook Cover',
      width: 851,
      height: 315,
      percentage: 105,
      icon: 'facebook'
    },
    {
      type: 'Facebook Ad',
      width: 1200,
      height: 628,
      percentage: 74,
      icon: 'facebook'
    },
    {
      type: 'Youtube Thumbnail',
      width: 1280,
      height: 720,
      percentage: 70,
      icon: 'youtube'
    },
    {
      type: 'Youtube Channel',
      width: 2560,
      height: 1440,
      percentage: 35,
      icon: 'youtube'
    },
    {
      type: 'Whatsapp Ad',
      width: 192,
      height: 192,
      percentage: 353,
      icon: 'whatsapp'
    },
    {
      type: 'Full HD',
      width: 1920,
      height: 1080,
      percentage: 46,
      icon: 'camera'
    },
    {
      type: 'invitaion',
      width: 551,
      height: 551,
      percentage: 151,
      icon: 'document',
    },
    {
      type: 'A4',
      width: 794.35,
      height: 1122.52,
      percentage: 71,
      icon: 'document',
    },
    {
      type: 'Business Card',
      width: 336,
      height: 192,
      percentage: 353,
      icon: 'business',
    }
]

export default TextStyle;
