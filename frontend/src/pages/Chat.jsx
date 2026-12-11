import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
    FiSend,
    FiMic,
    FiVolume2,
    FiVolumeX,
    FiTrash2,
    FiMessageSquare,
} from 'react-icons/fi'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import toast from 'react-hot-toast'

import chatService from '../services/chatService'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

const quickPrompts = [
    'What are some ways to improve my sleep?',
    'How can I maintain a healthy diet?',
    'What causes frequent headaches?',
    'How can I manage daily stress?',
]

export default function Chat() {
    const { user } = useAuth()
    const navigate = useNavigate()

    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [historyLoading, setHistoryLoading] = useState(false)
    const [speaking, setSpeaking] = useState(false)
    const [listening, setListening] = useState(false)

    const bottomRef = useRef(null)
    const recognitionRef = useRef(null)

    // Stop voice features when leaving the page
    useEffect(() => {
        return () => {
            window.speechSynthesis?.cancel()
            recognitionRef.current?.stop()
        }
    }, [])

    // Scroll to the latest message
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, loading])

    // Load previous conversations only when History is clicked
    const loadHistory = async () => {
        if (historyLoading) return

        setHistoryLoading(true)

        try {
            const history = await chatService.getChatHistory()

            const formattedMessages = history.flatMap((item) => [
                {
                    id: `${item.id}-user`,
                    role: 'user',
                    content: item.userMessage,
                },
                {
                    id: `${item.id}-ai`,
                    role: 'assistant',
                    content: item.aiResponse,
                },
            ])

            setMessages(formattedMessages)

            if (formattedMessages.length === 0) {
                toast('No previous conversations found')
            } else {
                toast.success('Chat history loaded')
            }
        } catch (error) {
            toast.error('Unable to load chat history')
        } finally {
            setHistoryLoading(false)
        }
    }

    // Send message to AI
    const sendMessage = async (message = input) => {
        const trimmedMessage = message.trim()

        if (!trimmedMessage || loading) return

        const temporaryId = Date.now()

        setMessages((previous) => [
            ...previous,
            {
                id: temporaryId,
                role: 'user',
                content: trimmedMessage,
            },
        ])

        setInput('')
        setLoading(true)

        try {
            const response = await chatService.sendMessage(trimmedMessage)

            setMessages((previous) => [
                ...previous,
                {
                    id: `${response.id}-ai`,
                    role: 'assistant',
                    content: response.aiResponse,
                },
            ])

            if (response.navigateToAppointments) {
                navigate('/appointments')
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Unable to get AI response'
            )
        } finally {
            setLoading(false)
        }
    }

    // Start a fresh chat display
    const clearChat = () => {
        setMessages([])
        setInput('')

        window.speechSynthesis?.cancel()
        setSpeaking(false)

        toast.success('Started a new chat')
    }

    // Read AI response aloud
    const speakMessage = (text) => {
        if (!('speechSynthesis' in window)) {
            toast.error('Text-to-speech is not supported in this browser')
            return
        }

        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(text)

        utterance.onstart = () => setSpeaking(true)
        utterance.onend = () => setSpeaking(false)
        utterance.onerror = () => setSpeaking(false)

        window.speechSynthesis.speak(utterance)
    }

    // Stop speaking
    const stopSpeaking = () => {
        window.speechSynthesis?.cancel()
        setSpeaking(false)
    }

    // Voice input
    const startVoiceInput = () => {
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition

        if (!SpeechRecognition) {
            toast.error('Voice input is not supported in this browser')
            return
        }

        if (listening) {
            recognitionRef.current?.stop()
            setListening(false)
            return
        }

        const recognition = new SpeechRecognition()

        recognition.lang = 'en-US'
        recognition.interimResults = false
        recognition.continuous = false

        recognition.onstart = () => setListening(true)

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript

            setInput((previous) =>
                previous ? `${previous} ${transcript}` : transcript
            )
        }

        recognition.onerror = () => {
            setListening(false)
            toast.error('Voice recognition failed')
        }

        recognition.onend = () => setListening(false)

        recognitionRef.current = recognition
        recognition.start()
    }

    if (historyLoading) {
        return <LoadingSpinner text="Loading your conversations..." />
    }

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)] max-w-5xl mx-auto">

            {/* Header */}
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h1 className="page-title">AI Medical Chat</h1>

                    <p className="text-white/40 text-sm mt-1">
                        Ask health-related questions and get general information.
                    </p>
                </div>

                <div className="flex gap-2">

                    {/* History button */}
                    <button
                        onClick={loadHistory}
                        disabled={loading || historyLoading}
                        className="btn-secondary flex items-center gap-2"
                        title="View previous conversations"
                    >
                        <FiMessageSquare />
                        <span>History</span>
                    </button>

                    {/* Stop speaking */}
                    {speaking && (
                        <button
                            onClick={stopSpeaking}
                            className="btn-secondary"
                            title="Stop speaking"
                        >
                            <FiVolumeX />
                        </button>
                    )}

                    {/* Clear chat */}
                    <button
                        onClick={clearChat}
                        className="btn-secondary"
                        title="Start a fresh chat"
                    >
                        <FiTrash2 />
                    </button>
                </div>
            </div>

            {/* Chat messages */}
            <div className="flex-1 overflow-y-auto glass-card rounded-2xl p-5 space-y-5">

                {/* Empty chat screen */}
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center py-10">

                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-5">
                            <FiMessageSquare size={30} className="text-white" />
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-2">
                            Hello, {user?.name || 'there'}!
                        </h2>

                        <p className="text-white/40 text-sm mb-8">
                            How can I help you today?
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                            {quickPrompts.map((prompt) => (
                                <button
                                    key={prompt}
                                    onClick={() => sendMessage(prompt)}
                                    disabled={loading}
                                    className="glass-card-hover p-4 text-left text-sm text-white/70"
                                >
                                    {prompt}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Display messages */}
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex gap-3 ${
                            message.role === 'user'
                                ? 'justify-end'
                                : 'justify-start'
                        }`}
                    >
                        {message.role === 'assistant' && (
                            <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                                🤖
                            </div>
                        )}

                        <div
                            className={`max-w-[85%] p-4 rounded-2xl ${
                                message.role === 'user'
                                    ? 'bg-blue-600 text-white rounded-tr-sm'
                                    : 'glass-card text-white/80 rounded-tl-sm'
                            }`}
                        >
                            {message.role === 'assistant' ? (
                                <>
                                    <div className="ai-response">
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                            {message.content || ''}
                                        </ReactMarkdown>
                                    </div>

                                    <button
                                        onClick={() =>
                                            speakMessage(message.content || '')
                                        }
                                        className="mt-3 text-white/40 hover:text-cyan-400"
                                        title="Read response aloud"
                                    >
                                        <FiVolume2 size={16} />
                                    </button>
                                </>
                            ) : (
                                <p className="text-sm whitespace-pre-wrap">
                                    {message.content}
                                </p>
                            )}
                        </div>
                    </div>
                ))}

                {/* AI thinking indicator */}
                {loading && (
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                            🤖
                        </div>

                        <div className="glass-card px-4 py-3 text-white/50 text-sm">
                            Thinking...
                        </div>
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* Message input */}
            <div className="mt-4 glass-card rounded-2xl p-3">
                <form
                    onSubmit={(event) => {
                        event.preventDefault()
                        sendMessage()
                    }}
                    className="flex items-center gap-2"
                >
                    {/* Voice input */}
                    <button
                        type="button"
                        onClick={startVoiceInput}
                        className={`p-3 rounded-xl ${
                            listening
                                ? 'bg-red-500 text-white'
                                : 'text-white/50 hover:text-cyan-400'
                        }`}
                        title="Voice input"
                    >
                        <FiMic size={20} />
                    </button>

                    <input
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        placeholder="Ask your health question..."
                        className="flex-1 bg-transparent outline-none text-white placeholder:text-white/30 px-2 py-3"
                        disabled={loading}
                    />

                    {/* Send button */}
                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        className="btn-primary p-3 rounded-xl disabled:opacity-40"
                        title="Send message"
                    >
                        <FiSend size={20} />
                    </button>
                </form>

                <p className="text-center text-white/30 text-xs mt-2">
                    General health information only. Not a substitute for professional medical advice.
                </p>
            </div>
        </div>
    )
}
