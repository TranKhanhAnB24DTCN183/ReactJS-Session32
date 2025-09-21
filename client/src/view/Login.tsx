// src/view/Login.tsx
import { Form, Input, Button, Card, message } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';

export default function Login() {
  const registeredUser = useSelector((state: any) => state.auth.registeredUser);
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  useEffect(() => {
    if (registeredUser) {
      form.setFieldsValue({
        email: registeredUser.email,
        password: registeredUser.password
      });
    }
  }, [registeredUser, form]);

  const onFinish = (values: any) => {
    if (registeredUser && values.email === registeredUser.email && values.password === registeredUser.password) {
      dispatch({ type: 'LOGIN', payload: { email: values.email } });
      message.success('Đăng nhập thành công!');
    } else {
      message.error('Sai email hoặc mật khẩu!');
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}
    >
      <Card title={<span style={{ fontSize: 24, fontWeight: 'bold' }}>Đăng nhập</span>} style={{ width: 400 }}>
        <Form layout="vertical" form={form} onFinish={onFinish}>
          <Form.Item label="Email" name="email" rules={[{ required: true, message: 'Vui lòng nhập email!' }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Password" name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu!' }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
