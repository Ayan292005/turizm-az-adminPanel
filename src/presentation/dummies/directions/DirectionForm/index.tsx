import { InboxOutlined, LoadingOutlined } from '@ant-design/icons';
import { useMutateDirectionContract } from '@presentation/contracts/directions/MutateDirectionContract';
import { useUploadContract } from '@presentation/contracts/UploadContract';
import type { UploadProps } from 'antd';
import { Button, Form, Input } from 'antd';
import { Upload } from 'antd';
import { memo } from 'react';
import { Controller } from 'react-hook-form';
const { Dragger } = Upload;

function DirectionForm() {
  const { mutateDirection, form, loading } = useMutateDirectionContract();
  const { handleUpload, loading: uploadLoading } = useUploadContract();
  const formErrors = form.formState.errors;

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    maxCount: 1,
    beforeUpload: async file => {
      await handleUpload(
        file,
        'directions', // папка для сохранения
        url => form.setValue('image', url), // записываем URL в форму
      );
      return false; // отменяем стандартное поведение загрузки
    },
  };

  return (
    <Form labelCol={{ span: 8 }} onFinish={mutateDirection} autoComplete="off">
      {/* Поле для названия */}
      <Form.Item help={formErrors?.name?.message} validateStatus={formErrors?.name ? 'error' : ''}>
        <Controller
          name="name"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Direction Name"
              onChange={e => {
                field.onChange(e);
                form.trigger('name'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      {/* Поле для загрузки изображения */}
      <Form.Item
        {...form.register('image')}
        help={formErrors?.image?.message}
        validateStatus={formErrors?.image ? 'error' : ''}
      >
        <Dragger {...uploadProps}>
          <p className="ant-upload-drag-icon">
            {uploadLoading ? <LoadingOutlined /> : <InboxOutlined />}
          </p>
          <p className="ant-upload-text">
            {uploadLoading ? 'Uploading...' : 'Click or drag image to upload'}
          </p>
        </Dragger>
      </Form.Item>

      {/* Кнопка отправки */}
      <Form.Item>
        <Button
          type="primary"
          color="primary"
          variant="solid"
          htmlType="submit"
          disabled={loading || uploadLoading}
        >
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
}

export default memo(DirectionForm);
