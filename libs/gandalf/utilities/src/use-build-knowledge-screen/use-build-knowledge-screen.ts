import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useBuildKnowledgeScreen = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [process, setProcess] = useState<'upload' | 'training' | 'success'>(
    'upload'
  );
  const [files, setFiles] = useState<File[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      setFiles((prev) => [...prev, ...fileArray]);
    }
  };

  const handleSelect = () => {
    inputRef.current?.click();
  };

  const navigateToHome = () => {
    navigate(-1);
  };

  const onContinueClick = () => {
    setProcess('training');
  };

  const onTestYourAgentClick = () => {
    navigate('/testAgent');
  };

  useEffect(() => {
    console.log('files: ', files);
  }, [files]);

  return {
    files,
    handleFileChange,
    handleSelect,
    inputRef,
    navigateToHome,
    onContinueClick,
    onTestYourAgentClick,
    process,
  };
};
