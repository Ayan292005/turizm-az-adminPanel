import { createContext, ReactNode, useContext } from 'react';
import { memo } from 'react';

export type UploadContract = {
  loading: boolean;
  error: string;
  handleUpload: (
    file: File,
    folderName: string,
    inputSetter: (link: string) => void,
  ) => Promise<void>;
  handleMultipleUpload: (files: File[], folderName: string) => Promise<void>;
};

const UploadContractContext = createContext<UploadContract | null>(null);

interface UploadContractProviderProps extends UploadContract {
  children: ReactNode;
}

export const UploadContractProvider = memo(
  ({ children, ...value }: UploadContractProviderProps) => {
    return (
      <UploadContractContext.Provider value={value}>{children}</UploadContractContext.Provider>
    );
  },
);

export const useUploadContract = () => {
  const context = useContext(UploadContractContext);

  if (!context) {
    throw new Error('useUploadContract must be used within a UploadContractProvider');
  }

  return context;
};
