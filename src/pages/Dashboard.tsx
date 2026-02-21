import React from 'react';
import { Typography, Row, Col, Card, Button, Progress, Tag, Divider, Layout } from 'antd';
import { BookOpen, Target, Clock, FileText, ChevronRight, PlayCircle, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Title, Text, Paragraph } = Typography;
const { Content } = Layout;

export function Dashboard() {
    const { user } = useAuth();

    return (
        <Content className="bg-[#f8fafc] min-h-[calc(100vh-64px)] py-8 px-4 sm:px-8 lg:px-12">
            <div className="max-w-7xl mx-auto space-y-8">
                {/* Welcome Header */}
                <div>
                    <Title level={2} className="!mb-1 text-[#003A70]">Welcome back, {user?.name}</Title>
                    <Text className="text-gray-500">Pick up right where you left off in your UGC NET preparation.</Text>
                </div>

                {/* Dashboard Grid */}
                <Row gutter={[24, 24]}>
                    {/* Main Course Modules */}
                    <Col xs={24} lg={16} className="space-y-6">
                        <Title level={4} className="!mb-0 text-gray-800">Your Study Modules</Title>

                        <Card className="w-full shadow-sm hover:shadow-md transition-shadow border-gray-200" bodyStyle={{ padding: 0 }}>
                            <div className="flex flex-col sm:flex-row">
                                <div className="bg-blue-50 p-6 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-gray-200 min-w-[140px]">
                                    <BookOpen className="text-[#003A70] mb-2" size={32} />
                                    <Text strong className="text-[#003A70]">Paper 1</Text>
                                    <Text type="secondary" className="text-xs">General</Text>
                                </div>
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <Title level={5} className="!mb-0">Teaching & Research Aptitude</Title>
                                            <Tag color="processing">In Progress</Tag>
                                        </div>
                                        <Paragraph className="text-gray-500 text-sm mb-4">
                                            Next up: Logical Reasoning - Understanding the structure of arguments.
                                        </Paragraph>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-xs text-gray-500">
                                            <span>Progress: 45%</span>
                                            <span>18/40 Lessons Complete</span>
                                        </div>
                                        <Progress percent={45} strokeColor="#003A70" showInfo={false} />
                                    </div>
                                    <div className="mt-4 flex gap-3">
                                        <Button type="primary" className="bg-[#003A70] flex-1 sm:flex-none">Continue Learning</Button>
                                        <Button className="flex-1 sm:flex-none flex items-center justify-center gap-2">
                                            <Download size={16} /> Syllabus PDF
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="w-full shadow-sm hover:shadow-md transition-shadow border-gray-200" bodyStyle={{ padding: 0 }}>
                            <div className="flex flex-col sm:flex-row">
                                <div className="bg-gray-50 p-6 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-gray-200 min-w-[140px]">
                                    <FileText className="text-gray-600 mb-2" size={32} />
                                    <Text strong className="text-gray-700">Paper 2</Text>
                                    <Text type="secondary" className="text-xs">Management</Text>
                                </div>
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <Title level={5} className="!mb-0">Management Fundamentals</Title>
                                            <Tag>Not Started</Tag>
                                        </div>
                                        <Paragraph className="text-gray-500 text-sm mb-4">
                                            Get started with Organizational Behavior and Human Resource Management.
                                        </Paragraph>
                                    </div>
                                    <div className="mt-4">
                                        <Button type="default" className="border-[#003A70] text-[#003A70]">Start Module</Button>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        <Card className="w-full shadow-sm hover:shadow-md transition-shadow border-gray-200" bodyStyle={{ padding: 0 }}>
                            <div className="flex flex-col sm:flex-row">
                                <div className="bg-blue-50/50 p-6 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-gray-200 min-w-[140px]">
                                    <Target className="text-[#003A70] mb-2" size={32} />
                                    <Text strong className="text-center">PYQ Archive</Text>
                                </div>
                                <div className="p-6 flex-1 flex flex-col justify-between">
                                    <div>
                                        <Title level={5} className="!mb-2">Previous Year Questions</Title>
                                        <Paragraph className="text-gray-500 text-sm mb-4">
                                            Access and practice chapter-wise past papers from 2014 to 2023 with detailed solutions.
                                        </Paragraph>
                                    </div>
                                    <div className="mt-2">
                                        <Button type="default" className="flex items-center gap-1">Browse Archive <ChevronRight size={16} /></Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </Col>

                    {/* Right Sidebar - Mock Tests */}
                    <Col xs={24} lg={8} className="space-y-6">
                        <Title level={4} className="!mb-0 text-gray-800">Mock Tests</Title>

                        <Card className="w-full shadow-sm border-blue-100 bg-blue-50/30">
                            <div className="text-center mb-6">
                                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm border border-blue-100 text-[#003A70]">
                                    <Clock size={32} />
                                </div>
                                <Title level={4} className="text-[#003A70] !mb-1">All India Free Mock Test</Title>
                                <Text type="secondary" className="text-sm border-b border-gray-200 pb-4 inline-block">NTA UGC NET Exam Pattern</Text>
                            </div>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between items-center text-sm">
                                    <Text className="text-gray-600">Total Questions:</Text>
                                    <Text strong>150 (Paper 1 + 2)</Text>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <Text className="text-gray-600">Total Marks:</Text>
                                    <Text strong>300</Text>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <Text className="text-gray-600">Duration:</Text>
                                    <Text strong>180 Minutes</Text>
                                </div>
                            </div>

                            <Link to="/test/nta-free-mock-1">
                                <Button type="primary" size="large" className="w-full bg-[#003A70] h-12 flex items-center justify-center gap-2 text-base font-medium shadow-md">
                                    <PlayCircle size={20} /> Start Test Now
                                </Button>
                            </Link>
                        </Card>

                        <Card title="Performance Analytics" size="small" className="shadow-sm border-gray-200">
                            <div className="text-center py-8">
                                <Text type="secondary" className="italic">
                                    Take a mock test to generate your performance analytics.
                                </Text>
                            </div>
                        </Card>
                    </Col>
                </Row>
            </div>
        </Content>
    );
}
