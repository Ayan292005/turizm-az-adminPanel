import useUpload from '@business/services/useUpload.ts';
import { UploadContractProvider } from '@presentation/contracts/UploadContract.tsx';
import { FC, memo, ReactNode } from 'react';

type UploadWidgetProps = {
  children: ReactNode;
};

const UploadWidget: FC<UploadWidgetProps> = ({ children }) => {
  const { loading, handleUpload, handleMultipleUpload, error } = useUpload();
  return (
    <UploadContractProvider
      error={error}
      loading={loading}
      handleUpload={handleUpload}
      handleMultipleUpload={handleMultipleUpload}
    >
      {children}
    </UploadContractProvider>
  );
};

export default memo(UploadWidget);
