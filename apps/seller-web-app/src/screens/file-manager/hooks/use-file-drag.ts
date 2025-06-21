import { FileObject } from '@zonofi/seller-rtk-store';
import { useState } from 'react';

interface DragImageOptions {
  width?: number;
  height?: number;
  text?: string;
  bgGradient?: [string, string];
  font?: string;
  textColor?: string;
}

interface useFileDragProps {
  handleMoveFile: ({
    moveItem,
    destinationFolder,
  }: {
    moveItem: FileObject;
    destinationFolder: FileObject;
  }) => void;
}

export const useFileDrag = ({ handleMoveFile }: useFileDragProps) => {
  const [draggedItem, setDraggedItem] = useState<FileObject | null>(null);
  const createCustomDragImage = ({
    width = 180,
    height = 100,
    text = '🚀 Custom Drag',
    bgGradient = ['#6a11cb', '#2575fc'],
    font = 'bold 18px Arial',
    textColor = '#ffffff',
  }: DragImageOptions = {}): HTMLCanvasElement => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    if (!ctx) return canvas;

    // Gradient background
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, bgGradient[0]);
    gradient.addColorStop(1, bgGradient[1]);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Text
    ctx.fillStyle = textColor;
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);

    // Border
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, width, height);

    return canvas;
  };
  const handleDragItem = (
    e: React.DragEvent<HTMLDivElement>,
    fileObject: FileObject
  ) => {
    e.dataTransfer.setData('text/plain', 'source-element');
    const customImage = createCustomDragImage({
      width: 200,
      height: 80,
      text: draggedItem.name,
      bgGradient: ['#ff9a9e', '#fad0c4'],
      font: "bold 16px 'Segoe UI'",
      textColor: '#000',
    });
    customImage.style.position = 'absolute';
    customImage.style.top = '-9999px';
    document.body.appendChild(customImage);
    console.log('test: dragged: ', fileObject);
    setDraggedItem(fileObject);
    e.dataTransfer.setDragImage(customImage, 15, 15);
  };

  const handleDragItemEnd = (event: React.DragEvent<HTMLDivElement>): void => {
    event.currentTarget.style.opacity = '1';
  };

  const handleDragItemOver = (event: React.DragEvent<HTMLDivElement>): void => {
    event.preventDefault();
  };

  const handleDropItem = (fileObject: FileObject) => {
    if (draggedItem.type === 'file') {
      console.log('test: 1');
      handleMoveFile({ moveItem: draggedItem, destinationFolder: fileObject });
    }
    console.log('test: fileObject: ', fileObject);
    console.log('test: draggedItem: ', draggedItem);
  };
  return {
    handleDragItem,
    handleDragItemEnd,
    handleDragItemOver,
    handleDropItem,
  };
};
