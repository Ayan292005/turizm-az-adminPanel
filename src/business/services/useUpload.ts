import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { UploadResponseDto } from '@infrastructure/dtos/upload/UploadResponseDto.ts';
import { uploadImage } from '@infrastructure/repositories/upload';
import { useMutation } from '@tanstack/react-query';
import { useCallback } from 'react';

export type UseUploadReturn = {
  loading: boolean;
  error: string;
  handleUpload: (file: File, folderName: string, inputSetter: (link: string) => void) => void;
  handleMultipleUpload: (files: File[], folderName: string) => void;
};

const useUpload = (): UseUploadReturn => {
  const { isPending, mutateAsync, error } = useMutation<
    UploadResponseDto[],
    HttpError,
    { fileFormData: FormData; folderName: string }
  >({
    mutationFn: ({ fileFormData, folderName }) => uploadImage(fileFormData, folderName),
    onError: errorRes => {
      showToasts(errorRes.message, 'error');
    },
  });

  const handleUpload = useCallback(
    async (file: File, folderName: string, inputSetter: (link: string) => void) => {
      const formData = new FormData();
      formData.append('file', file);
      const res = await mutateAsync({ fileFormData: formData, folderName });
      showToasts('Image uploaded successful', 'success');
      inputSetter(res[0].url);
      return res[0].url;
    },
    [mutateAsync],
  );

  const handleMultipleUpload = useCallback(
    async (files: File[], folderName: string) => {
      let uploads = '';
      for (const file of files) {
        const formData = new FormData();
        formData.append('file', file);
        const res = await mutateAsync({ fileFormData: formData, folderName });
        showToasts('Image uploaded successful', 'success');
        if (uploads === '') {
          uploads = res[0].url;
        } else {
          uploads = uploads + ',' + res[0].url;
        }
      }
      return uploads;
    },
    [mutateAsync],
  );

  return {
    loading: isPending,
    error: error?.message ?? '',
    handleUpload,
    handleMultipleUpload,
  };
};

export default useUpload;
