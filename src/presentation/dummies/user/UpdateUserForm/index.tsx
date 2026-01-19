import { UserOutlined } from '@ant-design/icons';
import { useGetDirectionsContract } from '@presentation/contracts/directions/GetDirectionsContract';
import { useUpdateUserContract } from '@presentation/contracts/user/UpdateUserContract';
import { Button, Form, Input, Select } from 'antd';
import { memo } from 'react';
import { Controller } from 'react-hook-form';

// type FormValues = {
//   fullName: string;
//   phoneNumber: string;
//   email: string;
//   password: string;
//   directions: string[];
// };

function UpdateUserForm() {
  const { updateUser, form, loading } = useUpdateUserContract();
  const formErrors = form.formState.errors;
  const { directions, loading: directionsLoading } = useGetDirectionsContract();

  const directionsSelect =
    directions?.map(direction => ({
      value: direction.id,
      label: direction.name,
    })) || [];

  return (
    <Form layout="vertical" onFinish={updateUser} autoComplete="off">
      {/* Поле для имени */}
      <Form.Item
        label="User Name"
        help={formErrors?.fullName?.message}
        validateStatus={formErrors?.fullName ? 'error' : ''}
      >
        <Controller
          name="fullName"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Enter User Name"
              prefix={<UserOutlined style={{ color: 'rgba(0,0,0,.25)' }} />}
              onChange={e => {
                field.onChange(e);
                form.trigger('fullName');
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Email"
        help={formErrors?.email?.message}
        validateStatus={formErrors?.email ? 'error' : ''}
      >
        <Controller
          name="email"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Enter Email"
              onChange={e => {
                field.onChange(e);
                form.trigger('email'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      <Form.Item
        label="Phone Number"
        help={formErrors?.phoneNumber?.message}
        validateStatus={formErrors?.phoneNumber ? 'error' : ''}
      >
        <Controller
          name="phoneNumber"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Enter Phone Number"
              onChange={e => {
                field.onChange(e);
                form.trigger('phoneNumber'); // Для валидации при изменении
              }}
            />
          )}
        />
      </Form.Item>

      {/* Поле для направлений */}
      <Form.Item
        label="Directions"
        help={formErrors?.directions?.message}
        validateStatus={formErrors?.directions ? 'error' : ''}
      >
        <Controller
          name="directions"
          control={form.control}
          render={({ field }) => (
            <Select
              mode="multiple"
              placeholder="Select Directions"
              options={directionsSelect}
              loading={directionsLoading}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
            />
          )}
        />
      </Form.Item>

      {/* Кнопка отправки */}
      <Form.Item>
        <Button type="primary" htmlType="submit" disabled={loading}>
          Submit
        </Button>
      </Form.Item>
    </Form>
  );
}

export default memo(UpdateUserForm);
