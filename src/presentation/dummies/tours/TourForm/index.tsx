import {
  InboxOutlined,
  LoadingOutlined,
  MinusCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useGetInfiniteHotels } from '@business/services/useScroll';
import { CurrencyEnum } from '@infrastructure/enums/CurrencyEnum.ts';
import { useGetDirectionsContract } from '@presentation/contracts/directions/GetDirectionsContract';
import { useGetHotelsContract } from '@presentation/contracts/hotels/GetHotelsContract';
import { useMutateTourContract } from '@presentation/contracts/tours/MutateTourContract';
import { useUploadContract } from '@presentation/contracts/UploadContract';
import type { UploadProps } from 'antd';
import { Button, DatePicker, Form, Input, InputNumber, Select, Space, Switch, Upload } from 'antd';
import TextArea from 'antd/es/input/TextArea';
import { memo } from 'react';
import { Controller, useFieldArray } from 'react-hook-form';
const { Dragger } = Upload;

function TourForm() {
  const { mutateTour, form, loading } = useMutateTourContract();
  const { handleUpload, loading: uploadLoading } = useUploadContract();
  const { directions, loading: directionsLoading } = useGetDirectionsContract();
  // const { hotels } = useGetHotelsContract();
  const { data, fetchNextPage, isFetchingNextPage } = useGetInfiniteHotels();

  const directionsSelect =
    directions?.map(direction => ({
      value: direction.id,
      label: direction.name,
    })) || [];

  // const hotelNameSelect =
  //   hotels?.data?.map(hotel => ({
  //     value: hotel.id,
  //     label: hotel.hotelName,
  //   })) || [];

  const hotelOptions = data?.pages.flatMap(page => 
    page.data.map(hotel => ({
      value: hotel.id,
      label: hotel.hotelName
    })) || [];

  // Обработчик скролла
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isNearBottom = scrollHeight - scrollTop <= clientHeight * 1.2;
    
    if (isNearBottom && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const formErrors = form.formState.errors;

  const { control } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'tourHotels',
  });

  const uploadProps: UploadProps = {
    name: 'file',
    multiple: false,
    maxCount: 1,
    beforeUpload: async file => {
      await handleUpload(
        file,
        'tours', // папка для сохранения
        url => form.setValue('tourPrimaryImage', url), // записываем URL в форму
      );
      return false; // отменяем стандартное поведение загрузки
    },
  };

  const uploadMultipleProps: UploadProps = {
    name: 'files',
    multiple: true,
    beforeUpload: async file => {
      await handleUpload(file, 'tourImages', url => {
        const currentImages = form.getValues('tourImages') || [];
        form.setValue('tourImages', [...currentImages, url]);
      });
      return false;
    },
  };

  return (
    <Form labelCol={{ span: 8 }} onFinish={mutateTour} autoComplete="off" layout="vertical">
      {/* Поле для названия */}

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          style={{ width: '100%' }}
          help={formErrors?.tourNameAz?.message}
          validateStatus={formErrors?.tourNameAz ? 'error' : ''}
          label="Tour Name Az:"
        >
          <Controller
            name="tourNameAz"
            control={form.control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Tour Name Az"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('tourNameAz'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Tour Name En:"
          style={{ width: '100%' }}
          help={formErrors?.tourNameEn?.message}
          validateStatus={formErrors?.tourNameEn ? 'error' : ''}
        >
          <Controller
            name="tourNameEn"
            control={form.control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Tour Name En"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('tourNameEn'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Tour Name Ru:"
          style={{ width: '100%' }}
          help={formErrors?.tourNameRu?.message}
          validateStatus={formErrors?.tourNameEn ? 'error' : ''}
        >
          <Controller
            name="tourNameRu"
            control={form.control}
            render={({ field }) => (
              <Input
                {...field}
                placeholder="Tour Name Ru"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('tourNameRu'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          label="Tour Desc Az:"
          style={{ width: '100%' }}
          help={formErrors?.descriptionAz?.message}
          validateStatus={formErrors?.descriptionAz ? 'error' : ''}
        >
          <Controller
            name="descriptionAz"
            control={form.control}
            render={({ field }) => (
              <TextArea
                autoSize={{ minRows: 2 }}
                {...field}
                placeholder="Tour Description Az"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('descriptionAz'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Tour Desc En:"
          style={{ width: '100%' }}
          help={formErrors?.descriptionEn?.message}
          validateStatus={formErrors?.descriptionEn ? 'error' : ''}
        >
          <Controller
            name="descriptionEn"
            control={form.control}
            render={({ field }) => (
              <TextArea
                autoSize={{ minRows: 2 }}
                {...field}
                placeholder="Tour Description En"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('descriptionEn'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="Tour Desc Ru:"
          style={{ width: '100%' }}
          help={formErrors?.descriptionRu?.message}
          validateStatus={formErrors?.descriptionRu ? 'error' : ''}
        >
          <Controller
            name="descriptionRu"
            control={form.control}
            render={({ field }) => (
              <TextArea
                autoSize={{ minRows: 2 }}
                {...field}
                placeholder="Tour Description Ru"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('descriptionRu'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          label="Start Date:"
          help={formErrors?.startDate?.message}
          validateStatus={formErrors?.startDate ? 'error' : ''}
        >
          <Controller
            name="startDate"
            control={form.control}
            render={({ field }) => (
              <DatePicker
                {...field}
                placeholder="Start Date"
                onChange={date => {
                  field.onChange(date);
                  form.trigger('startDate'); // Валидация при изменении
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          label="End Date:"
          help={formErrors?.endDate?.message}
          validateStatus={formErrors?.endDate ? 'error' : ''}
        >
          <Controller
            name="endDate"
            control={form.control}
            render={({ field }) => (
              <DatePicker
                {...field}
                placeholder="End Date"
                onChange={date => {
                  field.onChange(date);
                  form.trigger('endDate'); // Валидация при изменении
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <Form.Item
        label="Tour Map:"
        help={formErrors?.tourMap?.message}
        validateStatus={formErrors?.tourMap ? 'error' : ''}
      >
        <Controller
          name="tourMap"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Tour Map"
              onChange={e => {
                field.onChange(e);
                form.trigger('tourMap'); // Для валидации при изменении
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
        label="Currency:"
        help={formErrors?.currency?.message}
        validateStatus={formErrors?.currency ? 'error' : ''}
      >
        <Controller
          name="currency"
          control={form.control}
          render={({ field }) => (
            <Select
              {...field}
              placeholder="Currency"
              onChange={value => {
                field.onChange(value);
                form.trigger('currency'); // Валидация при изменении
              }}
            >
              <Select.Option value="USD">USD</Select.Option>
              <Select.Option value="EUR">EUR</Select.Option>
              <Select.Option value="AZN">AZN</Select.Option>
            </Select>
          )}
        />
      </Form.Item>

      <Form.Item
        label="Tour Type:"
        help={formErrors?.tourType?.message}
        validateStatus={formErrors?.tourType ? 'error' : ''}
      >
        <Controller
          name="tourType"
          control={form.control}
          render={({ field }) => (
            <Select
              {...field}
              placeholder="Tour Type"
              onChange={value => {
                field.onChange(value);
                form.trigger('tourType'); // Валидация при изменении
              }}
            >
              <Select.Option value="INDIVIDUAL">INDIVIDUAL</Select.Option>
              <Select.Option value="GROUP">GROUP</Select.Option>
            </Select>
          )}
        />
      </Form.Item>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          style={{ width: '100%' }}
          label="Enter Tags Az:"
          help={formErrors?.tagsAz?.message}
          validateStatus={formErrors?.tagsAz ? 'error' : ''}
        >
          <Controller
            name="tagsAz"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter tagsAz"
                onChange={val => {
                  field.onChange(val);
                  form.trigger('tagsAz'); // триггерим валидацию при необходимости
                }}
                value={field.value}
              ></Select>
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Enter Tags En:"
          help={formErrors?.tagsEn?.message}
          validateStatus={formErrors?.tagsEn ? 'error' : ''}
        >
          <Controller
            name="tagsEn"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter tagsEn"
                onChange={val => {
                  field.onChange(val);
                  form.trigger('tagsEn'); // триггерим валидацию при необходимости
                }}
                value={field.value}
              ></Select>
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Enter tags Ru:"
          help={formErrors?.tagsRu?.message}
          validateStatus={formErrors?.tagsRu ? 'error' : ''}
        >
          <Controller
            name="tagsRu"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter tagsRu"
                onChange={val => {
                  field.onChange(val);
                  form.trigger('tagsRu'); // триггерим валидацию при необходимости
                }}
                value={field.value}
              ></Select>
            )}
          />
        </Form.Item>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          style={{ width: '100%' }}
          label="Included Services Az:"
          help={formErrors?.includedServicesAz?.message}
          validateStatus={formErrors?.includedServicesAz ? 'error' : ''}
        >
          <Controller
            name="includedServicesAz"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter or select servicesAz"
                onChange={val => field.onChange(val)}
                value={field.value}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Included Services En:"
          help={formErrors?.includedServicesEn?.message}
          validateStatus={formErrors?.includedServicesEn ? 'error' : ''}
        >
          <Controller
            name="includedServicesEn"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter or select servicesEn"
                onChange={val => field.onChange(val)}
                value={field.value}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Included Services Ru:"
          help={formErrors?.includedServicesRu?.message}
          validateStatus={formErrors?.includedServicesRu ? 'error' : ''}
        >
          <Controller
            name="includedServicesRu"
            control={form.control}
            render={({ field }) => (
              <Select
                mode="tags"
                style={{ width: '100%' }}
                placeholder="Enter or select servicesRu"
                onChange={val => field.onChange(val)}
                value={field.value}
              />
            )}
          />
        </Form.Item>
      </div>

      <Form.Item
        label="Direction:"
        help={formErrors?.directionId?.message}
        validateStatus={formErrors?.directionId ? 'error' : ''}
      >
        <Controller
          name="directionId"
          control={form.control}
          render={({ field }) => (
            <Select
              placeholder="Select Direction"
              options={directionsSelect}
              loading={directionsLoading}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      </Form.Item>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          style={{ width: '100%' }}
          label="Price:"
          help={formErrors?.price?.message}
          validateStatus={formErrors?.price ? 'error' : ''}
        >
          <Controller
            name="price"
            control={form.control}
            render={({ field }) => (
              <InputNumber
                {...field}
                placeholder="Price"
                onChange={val => {
                  field.onChange(val === null ? undefined : Number(val));
                  form.trigger('price');
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Duration:"
          help={formErrors?.duration?.message}
          validateStatus={formErrors?.duration ? 'error' : ''}
        >
          <Controller
            name="duration"
            control={form.control}
            render={({ field }) => (
              <InputNumber
                {...field}
                placeholder="Duration"
                onChange={e => {
                  field.onChange(e);
                  form.trigger('duration'); // Для валидации при изменении
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          style={{ width: '100%' }}
          label="Hot Tour:"
          help={formErrors?.isHot?.message}
          validateStatus={formErrors?.isHot ? 'error' : ''}
        >
          <Controller
            name="isHot"
            control={form.control}
            render={({ field }) => (
              <Switch
                checked={field.value}
                onChange={checked => {
                  field.onChange(checked);
                  form.trigger('isHot'); // триггерим валидацию, если нужно
                }}
              />
            )}
          />
        </Form.Item>

        <Form.Item
          style={{ width: '100%' }}
          label="Air Ticket:"
          help={formErrors?.isAirTicketIncluded?.message}
          validateStatus={formErrors?.isAirTicketIncluded ? 'error' : ''}
        >
          <Controller
            name="isAirTicketIncluded"
            control={form.control}
            render={({ field }) => (
              <Switch
                checked={field.value}
                onChange={async checked => {
                  field.onChange(checked);
                  await form.trigger('isAirTicketIncluded');
                }}
              />
            )}
          />
        </Form.Item>
      </div>

      <Form.Item>
        {fields.map((field, index) => (
          <div key={field.id} style={{ border: '1px solid #ddd', padding: 16, marginBottom: 16 }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <label>Hotel:</label>
              <Controller
                name={`tourHotels.${index}.hotelId`}
                control={control}
                render={({ field }) => (
                  <Select {...field} options={hotelNameSelect} placeholder="Select Hotel" />
                )}
              />

              <label>Price:</label>
              <Controller
                name={`tourHotels.${index}.price`}
                control={control}
                render={({ field }) => (
                  <InputNumber {...field} style={{ width: '100%' }} placeholder="Price" />
                )}
              />

              <label>Currency:</label>
              <Controller
                name={`tourHotels.${index}.currency`}
                control={control}
                render={({ field }) => (
                  <Select {...field} placeholder="Currency">
                    <Select.Option value="USD">USD</Select.Option>
                    <Select.Option value="EUR">EUR</Select.Option>
                    <Select.Option value="AZN">AZN</Select.Option>
                  </Select>
                )}
              />

              <label>Breakfast Included:</label>
              <Controller
                name={`tourHotels.${index}.isBreakfastIncluded`}
                control={control}
                render={({ field }) => <Switch checked={field.value} onChange={field.onChange} />}
              />

              <label>Room Type:</label>
              <Controller
                name={`tourHotels.${index}.roomType`}
                control={control}
                render={({ field }) => <Input {...field} placeholder="Room Type" />}
              />

              <label>Additional Info:</label>
              <Controller
                name={`tourHotels.${index}.additionalInfo`}
                control={control}
                render={({ field }) => <Input {...field} placeholder="Additional Info" />}
              />

              <Button danger icon={<MinusCircleOutlined />} onClick={() => remove(index)}>
                Remove
              </Button>
            </Space>
          </div>
        ))}

        <Button
          type="dashed"
          onClick={() =>
            append({
              hotelId: '',
              price: 1,
              currency: CurrencyEnum.AZN,
              isBreakfastIncluded: false,
              roomType: '',
              additionalInfo: '',
            })
          }
          block
          icon={<PlusOutlined />}
        >
          Add Hotel
        </Button>
      </Form.Item>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Form.Item
          {...form.register('tourPrimaryImage')}
          help={formErrors?.tourPrimaryImage?.message}
          validateStatus={formErrors?.tourPrimaryImage ? 'error' : ''}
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
          help={formErrors?.tourImages?.message}
          validateStatus={formErrors?.tourImages ? 'error' : ''}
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

export default memo(TourForm);
