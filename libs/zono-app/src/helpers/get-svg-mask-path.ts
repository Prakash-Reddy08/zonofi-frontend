export const getSvgMaskPath = ({ size, position, canvasSize }) => {
  const positionX = position.x._value;
  const positionY = position.y._value;
  const sizeX = size.x._value;
  const sizeY = size.y._value;
  const cornerRadius = 10;

  const pathString = `
      M${cornerRadius},${cornerRadius}
      Q${cornerRadius},${cornerRadius} ${cornerRadius},0
      H${canvasSize.x - cornerRadius}
      Q${canvasSize.x},0 ${canvasSize.x},${cornerRadius}
      V${canvasSize.y - cornerRadius}
      Q${canvasSize.x},${canvasSize.y} ${canvasSize.x - cornerRadius},${
    canvasSize.y
  }
      H${cornerRadius}
      Q0,${canvasSize.y} 0,${canvasSize.y - cornerRadius}
      V${cornerRadius}
      Q0,0 ${cornerRadius},0
      Z
      M${positionX},${positionY}
      H${positionX + sizeX - cornerRadius}
      Q${positionX + sizeX},${positionY} ${positionX + sizeX},${
    positionY + cornerRadius
  }
      V${positionY + sizeY - cornerRadius}
      Q${positionX + sizeX},${positionY + sizeY} ${
    positionX + sizeX - cornerRadius
  },${positionY + sizeY}
      H${positionX + cornerRadius}
      Q${positionX},${positionY + sizeY} ${positionX},${
    positionY + sizeY - cornerRadius
  }
      V${positionY + cornerRadius}
      Q${positionX},${positionY} ${positionX + cornerRadius},${positionY}
      Z
    `;

  return pathString;
};
