import React from 'react';

// Mock icon component
const Icon = ({ name, size = 20, color = '#000', ...props }) => {
  return React.createElement(
    'span',
    {
      ...props,
      style: {
        fontSize: size,
        color,
        fontFamily: 'monospace',
        ...props.style,
      },
    },
    '⭐'
  ); // Generic icon placeholder
};

// Mock icon sets
const MaterialIcons = Icon;
const MaterialCommunityIcons = Icon;
const FontAwesome = Icon;
const FontAwesome5 = Icon;
const Ionicons = Icon;
const Feather = Icon;
const AntDesign = Icon;
const Entypo = Icon;
const EvilIcons = Icon;
const Foundation = Icon;
const Octicons = Icon;
const SimpleLineIcons = Icon;
const Zocial = Icon;

// Create icon set mock
const createIconSet = () => Icon;
const createIconSetFromFontello = () => Icon;
const createIconSetFromIcoMoon = () => Icon;

// Export individual icon sets for directory-style imports
export const MaterialIcons_export = MaterialIcons;
export const MaterialCommunityIcons_export = MaterialCommunityIcons;
export const FontAwesome_export = FontAwesome;
export const FontAwesome5_export = FontAwesome5;
export const Ionicons_export = Ionicons;
export const Feather_export = Feather;
export const AntDesign_export = AntDesign;
export const Entypo_export = Entypo;
export const EvilIcons_export = EvilIcons;
export const Foundation_export = Foundation;
export const Octicons_export = Octicons;
export const SimpleLineIcons_export = SimpleLineIcons;
export const Zocial_export = Zocial;

export {
  MaterialIcons,
  MaterialCommunityIcons,
  FontAwesome,
  FontAwesome5,
  Ionicons,
  Feather,
  AntDesign,
  Entypo,
  EvilIcons,
  Foundation,
  Octicons,
  SimpleLineIcons,
  Zocial,
  createIconSet,
  createIconSetFromFontello,
  createIconSetFromIcoMoon,
};

export default Icon;

// For CommonJS compatibility
module.exports = Icon;
module.exports.MaterialIcons = MaterialIcons;
module.exports.MaterialCommunityIcons = MaterialCommunityIcons;
module.exports.FontAwesome = FontAwesome;
module.exports.FontAwesome5 = FontAwesome5;
module.exports.Ionicons = Ionicons;
module.exports.Feather = Feather;
module.exports.AntDesign = AntDesign;
module.exports.Entypo = Entypo;
module.exports.EvilIcons = EvilIcons;
module.exports.Foundation = Foundation;
module.exports.Octicons = Octicons;
module.exports.SimpleLineIcons = SimpleLineIcons;
module.exports.Zocial = Zocial;
module.exports.createIconSet = createIconSet;
module.exports.createIconSetFromFontello = createIconSetFromFontello;
module.exports.createIconSetFromIcoMoon = createIconSetFromIcoMoon;
