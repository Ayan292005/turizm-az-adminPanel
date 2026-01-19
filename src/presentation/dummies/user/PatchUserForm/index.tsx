import { usePatchUserContract } from '@presentation/contracts/user/PatchUserContract';
import { Button, Form, Input } from 'antd';
import { memo } from 'react';
import { Controller } from 'react-hook-form';

function PatchUserForm() {
  const { patchUser, form, loading } = usePatchUserContract();
  const formErrors = form.formState.errors;

  return (
    <Form layout="vertical" onFinish={patchUser} autoComplete="off">
      {/* Поле для имени */}
      <Form.Item
        label="Password"
        help={formErrors?.password?.message}
        validateStatus={formErrors?.password ? 'error' : ''}
      >
        <Controller
          name="password"
          control={form.control}
          render={({ field }) => (
            <Input
              {...field}
              placeholder="Enter Password"
              onChange={e => {
                field.onChange(e);
                form.trigger('password');
              }}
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

export default memo(PatchUserForm);
