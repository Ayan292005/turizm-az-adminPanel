import { http } from '@infrastructure/api';
import { UploadResponseDto } from '@infrastructure/dtos/upload/UploadResponseDto';

export const uploadImage = async (fileFormData: FormData, folderName: string) => {
  return http<UploadResponseDto[]>({
    url: `/uploads/image`,
    method: 'POST',
    data: fileFormData,
    params: {
      folder: folderName,
    },
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};
