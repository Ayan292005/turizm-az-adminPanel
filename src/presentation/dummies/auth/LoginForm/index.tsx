import { useLoginContract } from '@presentation/contracts/auth/LoginContract.tsx';
import { Button, Card, Form, Input } from 'antd';
import { memo } from 'react';
import { Controller } from 'react-hook-form';

import styles from './loginform.module.css';

const LoginForm = () => {
  const { form, loading, signIn } = useLoginContract();
  const formErrors = form.formState.errors;
  console.log(form.formState.errors);

  return (
    <div className={styles.logForm}>
      <Card title={<p className={styles.title}>Sign In</p>} className={styles.cardForm}>
        <Form className={styles.form} onFinish={signIn} layout="vertical">
          <Form.Item
            label={<span className={styles.label}>Email:</span>}
            help={formErrors?.email?.message}
            validateStatus={formErrors?.email ? 'error' : ''}
          >
            <Controller
              name="email"
              control={form.control}
              render={({ field }) => (
                <Input
                  {...field}
                  className={styles.cardFormInput}
                  variant="underlined"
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
            label={<span className={styles.label}>Password:</span>}
            help={formErrors?.password?.message}
            validateStatus={formErrors?.password ? 'error' : ''}
          >
            <Controller
              name="password"
              control={form.control}
              render={({ field }) => (
                <Input.Password
                  className={styles.cardFormInput}
                  {...field}
                  variant="underlined"
                  placeholder="Enter Password"
                  onChange={e => {
                    field.onChange(e);
                    form.trigger('password'); // Для валидации при изменении
                  }}
                />
              )}
            />
          </Form.Item>
          <Form.Item>
            <Button color="default" variant="solid" htmlType="submit" disabled={loading}>
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Card>
      {/* </div> */}
    </div>
  );
};

export default memo(LoginForm);
