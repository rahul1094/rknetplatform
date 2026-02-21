import React, { useState } from 'react';
import { Form, Input, Button, Typography, Layout, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const { Title, Text } = Typography;
const { Content } = Layout;

export function Login() {
    const [isLogin, setIsLogin] = useState(true);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/dashboard';

    const onFinish = (values: any) => {
        console.log('Received values of form: ', values);
        // Simulate API call and authentication
        login();
        navigate(from, { replace: true });
    };

    return (
        <Content className="flex min-h-[calc(100vh-64px)] bg-[#f8fafc] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-10">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-[#003A70] mb-4">
                        <BookOpen size={24} />
                    </div>
                    <Title level={3} className="!mb-1 text-[#003A70]">
                        {isLogin ? 'Welcome Back' : 'Create an Account'}
                    </Title>
                    <Text type="secondary">
                        {isLogin ? 'Log in to access your dashboard' : 'Sign up to start your UGC NET journey'}
                    </Text>
                </div>

                <Form
                    name="auth_form"
                    className="w-full"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                    layout="vertical"
                    size="large"
                >
                    {!isLogin && (
                        <Form.Item
                            name="name"
                            rules={[{ required: true, message: 'Please input your Name!' }]}
                        >
                            <Input prefix={<UserOutlined className="text-gray-400" />} placeholder="Full Name" />
                        </Form.Item>
                    )}

                    <Form.Item
                        name="email"
                        rules={[
                            { required: true, message: 'Please input your Email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input prefix={<MailOutlined className="text-gray-400" />} placeholder="Email Address" />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Please input your Password!' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined className="text-gray-400" />}
                            placeholder="Password"
                        />
                    </Form.Item>

                    <Form.Item className="mt-6 mb-4">
                        <Button type="primary" htmlType="submit" className="w-full h-12 bg-[#003A70] font-medium text-base">
                            {isLogin ? 'Log In' : 'Sign Up'}
                        </Button>
                    </Form.Item>

                    <div className="text-center">
                        <Text type="secondary" className="text-sm">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                type="button"
                                className="text-[#003A70] font-medium hover:underline bg-transparent border-none cursor-pointer p-0"
                                onClick={() => setIsLogin(!isLogin)}
                            >
                                {isLogin ? 'Sign up' : 'Log in'}
                            </button>
                        </Text>
                    </div>
                </Form>
            </div>
        </Content>
    );
}
