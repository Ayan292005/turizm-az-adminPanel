import { InboxOutlined, LoadingOutlined } from '@ant-design/icons';
import { useMutateHotelContract } from '@presentation/contracts/hotels/MutateHotelContract';
import { useUploadContract } from '@presentation/contracts/UploadContract';
import type { UploadProps } from 'antd';
import { Button, Form, Input, InputNumber } from 'antd';
import { Upload } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { memo } from 'react';
import { Controller } from 'react-hook-form';
const { Dragger } = Upload;

function HotelForm() {
  const { mutateHotel, form, loading } = useMutateHotelContract();
  const { handleUpload, loading: uploadLoading } = useUploadContract();
  const formErrors = form.formState.errors;

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    maxCount: 1,
    beforeUpload: async file => {
      await handleUpload(
        file,
        'hotels', // папка для сохранения
        url => form.setValue('primaryImage', url), // записываем URL в форму
      );
      return false; // отменяем стандартное поведение загрузки
    },
  };

  const uploadMultipleProps: UploadProps = {
    name: 'files',
    multiple: true,
    beforeUpload: async file => {
      await handleUpload(file, 'hotelImages', url => {
        const currentImages = form.getValues('hotelImages') || [];
        form.setValue('hotelImages', [...currentImages, url]);
      });
      return false;
    },
  };

  return (
    <Form labelCol={{ span: 8 }} onFinish={mutateHotel} autoComplete="off" layout="vertical">
      {/* Поле для названия */}
      <Form.Item
        label="Hotel Name:"
        help={formErrors?.hotelName?.message}
        validateStatus={formErrors?.hotelName ? 'error' : ''}
      >
        <Controller
          name="hotelName"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Hotel Name"
              onChange={e => {
                field.onChange(e);
                form.trigger('hotelName'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      {/* Поле для названия */}
      <Form.Item
        label="Hotel Description En:"
        help={formErrors?.hotelDescriptionEn?.message}
        validateStatus={formErrors?.hotelDescriptionEn ? 'error' : ''}
      >
        <Controller
          name="hotelDescriptionEn"
          control={form.control}
          render={({ field }) => (
            <TextArea
              autoSize={{ minRows: 2 }}
              {...field}
              placeholder="Hotel Description En"
              onChange={e => {
                field.onChange(e);
                form.trigger('hotelDescriptionEn'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Hotel Description Ru:"
        help={formErrors?.hotelDescriptionRu?.message}
        validateStatus={formErrors?.hotelDescriptionRu ? 'error' : ''}
      >
        <Controller
          name="hotelDescriptionRu"
          control={form.control}
          render={({ field }) => (
            <TextArea
              autoSize={{ minRows: 2 }}
              {...field}
              placeholder="Hotel Description Ru"
              onChange={e => {
                field.onChange(e);
                form.trigger('hotelDescriptionRu'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Hotel Description Az:"
        help={formErrors?.hotelDescriptionAz?.message}
        validateStatus={formErrors?.hotelDescriptionAz ? 'error' : ''}
      >
        <Controller
          name="hotelDescriptionAz"
          control={form.control}
          render={({ field }) => (
            <TextArea
              autoSize={{ minRows: 2 }}
              {...field}
              placeholder="Hotel Description Az"
              onChange={e => {
                field.onChange(e);
                form.trigger('hotelDescriptionAz'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Country:"
        help={formErrors?.country?.message}
        validateStatus={formErrors?.country ? 'error' : ''}
      >
        <Controller
          name="country"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Country"
              onChange={e => {
                field.onChange(e);
                form.trigger('country'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>
      <Form.Item
        label="City:"
        help={formErrors?.city?.message}
        validateStatus={formErrors?.city ? 'error' : ''}
      >
        <Controller
          name="city"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="City"
              onChange={e => {
                field.onChange(e);
                form.trigger('city'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Address:"
        help={formErrors?.address?.message}
        validateStatus={formErrors?.address ? 'error' : ''}
      >
        <Controller
          name="address"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Address"
              onChange={e => {
                field.onChange(e);
                form.trigger('address'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Stars:"
        help={formErrors?.stars?.message}
        validateStatus={formErrors?.stars ? 'error' : ''}
      >
        <Controller
          name="stars"
          control={form.control}
          render={({ field }) => (
            <InputNumber
              {...field}
              placeholder="Stars"
              onChange={e => {
                field.onChange(e);
                form.trigger('stars'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      {/* Поле для загрузки изображения */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          {...form.register('primaryImage')}
          help={formErrors?.primaryImage?.message}
          validateStatus={formErrors?.primaryImage ? 'error' : ''}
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

        <Form.Item
          help={formErrors?.hotelImages?.message}
          validateStatus={formErrors?.hotelImages ? 'error' : ''}
        >
          <Dragger {...uploadMultipleProps}>
            <p className="ant-upload-drag-icon">
              {uploadLoading ? <LoadingOutlined /> : <InboxOutlined />}
            </p>
            <p className="ant-upload-text">
              {uploadLoading ? 'Uploading...' : 'Click or drag images to upload (multiple)'}
            </p>
          </Dragger>
        </Form.Item>
      </div>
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

export default memo(HotelForm);
