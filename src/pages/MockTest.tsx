import React, { useState, useEffect } from 'react';
import { Button, Layout, Typography, Divider, Space, Radio, Tag, Avatar, Modal } from 'antd';
import { UserOutlined, ClockCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const { Title, Text, Paragraph } = Typography;

// Mock question data
const mockQuestions = Array.from({ length: 50 }).map((_, i) => ({
    id: i + 1,
    text: `Q${i + 1}. Which of the following is a non-probability sampling method?`,
    options: [
        'Simple Random Sampling',
        'Stratified Sampling',
        'Quota Sampling',
        'Cluster Sampling'
    ]
}));

type QuestionStatus = 'not_visited' | 'not_answered' | 'answered' | 'marked_for_review' | 'answered_and_marked';

export function MockTest() {
    const navigate = useNavigate();
    const [currentQuestion, setCurrentQuestion] = useState(1);
    const [timeLeft, setTimeLeft] = useState(180 * 60); // 180 minutes in seconds

    // State for tracking test behavior
    const [questionStatus, setQuestionStatus] = useState<Record<number, QuestionStatus>>({});
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    // Initialize status on load
    useEffect(() => {
        const initialStatus: Record<number, QuestionStatus> = {};
        mockQuestions.forEach(q => {
            initialStatus[q.id] = 'not_visited';
        });
        // First question is visited but not answered upon load
        initialStatus[1] = 'not_answered';
        setQuestionStatus(initialStatus);
    }, []);

    // Update selected option when question changes
    useEffect(() => {
        setSelectedOption(answers[currentQuestion] ?? null);

        // Mark as not answered if visiting for first time
        if (questionStatus[currentQuestion] === 'not_visited') {
            setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'not_answered' }));
        }
    }, [currentQuestion, answers]);

    // Timer logic
    useEffect(() => {
        if (timeLeft <= 0) {
            navigate('/dashboard'); // Auto-submit when time is up
            return;
        }
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, navigate]);

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const currentQDetails = mockQuestions[currentQuestion - 1];

    // Action Handlers
    const handleSaveAndNext = () => {
        if (selectedOption !== null) {
            setAnswers(prev => ({ ...prev, [currentQuestion]: selectedOption }));
            setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'answered' }));
        } else {
            setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'not_answered' }));
        }
        if (currentQuestion < mockQuestions.length) setCurrentQuestion(prev => prev + 1);
    };

    const handleClearResponse = () => {
        setSelectedOption(null);
        const newAnswers = { ...answers };
        delete newAnswers[currentQuestion];
        setAnswers(newAnswers);
        setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'not_answered' }));
    };

    const handleMarkForReviewAndNext = () => {
        if (selectedOption !== null) {
            setAnswers(prev => ({ ...prev, [currentQuestion]: selectedOption }));
            setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'answered_and_marked' }));
        } else {
            setQuestionStatus(prev => ({ ...prev, [currentQuestion]: 'marked_for_review' }));
        }
        if (currentQuestion < mockQuestions.length) setCurrentQuestion(prev => prev + 1);
    };

    const handleSubmit = () => {
        Modal.confirm({
            title: 'Submit Test',
            icon: <ExclamationCircleOutlined />,
            content: 'Are you sure you want to submit the test? You cannot make changes after submission.',
            okText: 'Yes, Submit',
            cancelText: 'Cancel',
            onOk() {
                navigate('/dashboard');
            },
            okButtonProps: { className: "bg-[#003A70]" }
        });
    };

    // Status counters
    const counts = {
        answered: Object.values(questionStatus).filter(s => s === 'answered').length,
        notAnswered: Object.values(questionStatus).filter(s => s === 'not_answered').length,
        notVisited: Object.values(questionStatus).filter(s => s === 'not_visited').length,
        markedForReview: Object.values(questionStatus).filter(s => s === 'marked_for_review').length,
        answeredAndMarked: Object.values(questionStatus).filter(s => s === 'answered_and_marked').length,
    };

    // Helper for palette class names
    const getPaletteClass = (status: QuestionStatus) => {
        const base = "w-10 h-10 flex items-center justify-center font-bold cursor-pointer text-sm mb-2 rounded-sm transform transition-transform hover:scale-105";
        switch (status) {
            case 'answered': return `${base} bg-green-500 text-white`;
            case 'not_answered': return `${base} bg-red-500 text-white`;
            case 'not_visited': return `${base} bg-gray-200 text-gray-600 border border-gray-300`;
            case 'marked_for_review': return `${base} bg-purple-500 text-white rounded-full`;
            case 'answered_and_marked': return `${base} bg-purple-500 text-white rounded-full relative after:content-[''] after:w-2 after:h-2 after:bg-green-500 after:rounded-full after:absolute after:-bottom-1 after:-right-1`;
            default: return `${base} bg-gray-200`;
        }
    };

    return (
        <Layout className="min-h-screen bg-gray-50 flex flex-col">
            {/* NTA Style Header */}
            <Header className="bg-[#4d6b8c] h-16 px-4 flex items-center justify-between shadow-md">
                <div className="text-white">
                    <Title level={4} className="!text-white !m-0 !font-semibold tracking-wide">UGC NET EXAM</Title>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-white text-lg font-mono font-bold flex items-center gap-2 bg-[#2d4b6c] px-4 py-1 rounded">
                        <ClockCircleOutlined /> Time Left: {formatTime(timeLeft)}
                    </div>
                    <div className="flex items-center gap-2 text-white bg-[#2d4b6c] px-3 py-1 rounded">
                        <Avatar size="small" icon={<UserOutlined />} className="bg-white text-[#4d6b8c]" />
                        <span className="font-medium hidden sm:inline">Aspirant Name</span>
                    </div>
                </div>
            </Header>

            <div className="flex flex-1 flex-col lg:flex-row overflow-hidden">
                {/* Main Content Area */}
                <Content className="flex-1 flex flex-col bg-white border-r border-gray-200 overflow-y-auto">
                    {/* Section Tabs Area (Simulated) */}
                    <div className="bg-gray-100 border-b border-gray-200 px-6 py-2 flex items-center font-medium shadow-inner">
                        <div className="bg-[#4d6b8c] text-white px-4 py-1 rounded-sm text-sm cursor-pointer shadow-sm">
                            Paper 1
                        </div>
                    </div>

                    <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                        <div className="flex justify-between border-b border-gray-200 pb-4 mb-6">
                            <Text className="text-lg font-bold">Question No. {currentQuestion}</Text>
                            <Text className="text-gray-500 font-medium">Paper 1</Text>
                        </div>

                        <div className="text-lg text-gray-800 mb-8 max-w-4xl" dangerouslySetInnerHTML={{ __html: currentQDetails.text }} />

                        <div className="mt-8 pl-4">
                            <Radio.Group
                                onChange={(e) => setSelectedOption(e.target.value)}
                                value={selectedOption}
                                className="flex flex-col gap-4 w-full"
                            >
                                {currentQDetails.options.map((option, index) => (
                                    <Radio key={index} value={index} className="flex items-center text-base p-1">
                                        <span className="ml-2">{option}</span>
                                    </Radio>
                                ))}
                            </Radio.Group>
                        </div>
                    </div>

                    {/* Action Footer */}
                    <div className="border-t border-gray-200 bg-gray-50 p-4 md:px-8 flex flex-wrap gap-3 justify-between shadow-inner">
                        <Space className="flex-wrap">
                            <Button size="large" onClick={handleSaveAndNext} className="bg-green-600 border-green-600 text-white hover:!text-white hover:!bg-green-700 hover:!border-green-700 font-medium font-sans w-full sm:w-auto">
                                Save & Next
                            </Button>
                            <Button size="large" onClick={handleClearResponse} className="bg-white text-gray-700 font-medium border-gray-300 w-full sm:w-auto">
                                Clear Response
                            </Button>
                            <Button size="large" onClick={handleMarkForReviewAndNext} className="bg-yellow-500 border-yellow-500 text-white hover:!text-white hover:!bg-yellow-600 hover:!border-yellow-600 font-medium font-sans w-full sm:w-auto">
                                Save & Mark for Review
                            </Button>
                        </Space>
                    </div>
                </Content>

                {/* Right Sidebar - Palette */}
                <Sider width={320} theme="light" className="bg-gray-50 border-l border-gray-200 flex flex-col h-full lg:h-auto overflow-y-auto">
                    <div className="p-4 border-b border-gray-200 bg-[#eef2f6]">
                        <Title level={5} className="!mb-4 !text-[#4d6b8c]">Question Palette</Title>

                        <div className="grid grid-cols-2 gap-x-2 gap-y-3 mb-2">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-sm bg-gray-200 border border-gray-300 text-gray-600 flex items-center justify-center font-bold text-xs">{counts.notVisited}</div>
                                <span className="text-xs text-gray-700 font-medium leading-tight">Not Visited</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-sm bg-red-500 text-white flex items-center justify-center font-bold text-xs shadow-inner shadow-red-700/50">{counts.notAnswered}</div>
                                <span className="text-xs text-gray-700 font-medium leading-tight">Not Answered</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-sm bg-green-500 text-white flex items-center justify-center font-bold text-xs shadow-inner shadow-green-700/50">{counts.answered}</div>
                                <span className="text-xs text-gray-700 font-medium leading-tight">Answered</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-xs shadow-inner shadow-purple-700/50">{counts.markedForReview}</div>
                                <span className="text-xs text-gray-700 font-medium leading-tight">Marked for Review</span>
                            </div>
                            <div className="flex items-center gap-2 col-span-2 mt-1">
                                <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-xs relative after:content-[''] after:w-2 after:h-2 after:bg-green-500 after:rounded-full after:absolute after:-bottom-1 after:-right-1 border border-purple-600">{counts.answeredAndMarked}</div>
                                <span className="text-xs text-gray-700 font-medium leading-tight">Answered & Marked for Review (will be considered for evaluation)</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 p-4 bg-white overflow-y-auto min-h-[250px]">
                        <div className="flex flex-wrap gap-2 justify-start">
                            {mockQuestions.map((q) => (
                                <div
                                    key={q.id}
                                    className={getPaletteClass(questionStatus[q.id] || 'not_visited')}
                                    onClick={() => setCurrentQuestion(q.id)}
                                >
                                    {q.id}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-center">
                        <Button type="primary" size="large" danger onClick={handleSubmit} className="w-full font-bold h-12 text-base tracking-wide bg-[#dc3545] hover:bg-[#c82333] border-none shadow-md">
                            Submit Test
                        </Button>
                    </div>
                </Sider>
            </div>
        </Layout>
    );
}
