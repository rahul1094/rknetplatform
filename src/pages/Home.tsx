import React from 'react';
import { Button, Typography, Space, Row, Col, Card } from 'antd';
import { BookOpen, Target, CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const { Title, Paragraph, Text } = Typography;

export function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-white border-b border-gray-200 py-20 px-6 sm:px-12 lg:px-24">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 space-y-8">
                        <Title level={1} className="text-[#003A70] !mb-0 font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight">
                            Master UGC NET with <br />
                            <span className="text-[#002b5e]">Professional Precision</span>
                        </Title>
                        <Paragraph className="text-lg text-gray-600 max-w-xl">
                            RKNET provides an enterprise-grade learning platform specifically designed for UGC NET aspirants. Access comprehensive study materials for Paper 1 & 2, and practice with our authentic NTA-style mock tests.
                        </Paragraph>
                        <Space size="large" className="pt-4">
                            <Link to="/login">
                                <Button type="primary" size="large" className="bg-[#003A70] h-12 px-8 text-base font-semibold shadow-md flex items-center gap-2">
                                    Start Learning <ArrowRight size={18} />
                                </Button>
                            </Link>
                            <Link to="/login">
                                <Button size="large" className="h-12 px-8 text-base font-semibold border-[#003A70] text-[#003A70] hover:bg-blue-50 flex items-center gap-2">
                                    Take Free Test <Target size={18} />
                                </Button>
                            </Link>
                        </Space>
                    </div>

                    <div className="flex-1 w-full flex justify-center">
                        {/* Visual representation of the platform */}
                        <div className="relative w-full max-w-md aspect-square bg-gradient-to-tr from-blue-50 to-white rounded-2xl border border-gray-200 shadow-xl p-8 flex flex-col gap-4">
                            <div className="h-8 w-1/3 bg-gray-200 rounded-md mb-4"></div>
                            <div className="flex gap-4 mb-4">
                                <div className="h-24 flex-1 bg-white border border-gray-100 rounded-xl shadow-sm"></div>
                                <div className="h-24 flex-1 bg-[#003A70] rounded-xl shadow-md opacity-90"></div>
                            </div>
                            <div className="space-y-3">
                                <div className="h-4 w-full bg-gray-100 rounded"></div>
                                <div className="h-4 w-5/6 bg-gray-100 rounded"></div>
                                <div className="h-4 w-4/6 bg-gray-100 rounded"></div>
                            </div>

                            {/* Floating element simulating test interface */}
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                    <CheckCircle size={20} />
                                </div>
                                <div>
                                    <Text strong className="block text-sm">Mock Test Score</Text>
                                    <Text type="secondary" className="text-xs">Paper 1: 85/100</Text>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Value Proposition Section */}
            <section className="bg-[#f8fafc] py-20 px-6 sm:px-12 lg:px-24">
                <div className="max-w-7xl mx-auto space-y-16">
                    <div className="text-center max-w-3xl mx-auto space-y-4">
                        <Title level={2} className="text-[#003A70]">The "Consulting-Style" Approach to Learning</Title>
                        <Paragraph className="text-gray-600 text-base">
                            We apply the rigorous analytical frameworks of top consulting firms to UGC NET preparation, ensuring maximum efficiency and highest probability of success.
                        </Paragraph>
                    </div>

                    <Row gutter={[32, 32]}>
                        <Col xs={24} md={8}>
                            <Card className="h-full border-gray-200 hover:shadow-lg transition-shadow" bodyStyle={{ padding: '32px' }}>
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#003A70] mb-6">
                                    <BookOpen size={24} />
                                </div>
                                <Title level={4} className="mb-3">Structured Curriculum</Title>
                                <Paragraph className="text-gray-500 text-sm">
                                    Complete syllabus coverage for Paper 1 & 2 broken down into manageable, highly-focused modules.
                                </Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} md={8}>
                            <Card className="h-full border-gray-200 hover:shadow-lg transition-shadow" bodyStyle={{ padding: '32px' }}>
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#003A70] mb-6">
                                    <Target size={24} />
                                </div>
                                <Title level={4} className="mb-3">NTA-Style Mock Tests</Title>
                                <Paragraph className="text-gray-500 text-sm">
                                    Practice in an environment identical to the actual exam. Familiarize yourself with the interface and manage your time effectively.
                                </Paragraph>
                            </Card>
                        </Col>
                        <Col xs={24} md={8}>
                            <Card className="h-full border-gray-200 hover:shadow-lg transition-shadow" bodyStyle={{ padding: '32px' }}>
                                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-[#003A70] mb-6">
                                    <CheckCircle size={24} />
                                </div>
                                <Title level={4} className="mb-3">PYQ Archive Validation</Title>
                                <Paragraph className="text-gray-500 text-sm">
                                    Extensive repository of Previous Year Questions with detailed analytical solutions to identify examiner patterns.
                                </Paragraph>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </section>
        </div>
    );
}
