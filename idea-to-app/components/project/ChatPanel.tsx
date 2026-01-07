import React, { useEffect, useRef, useState, FormEvent } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import LoadingSpinner from '../ui/LoadingSpinner';
import { ChatMessage, User } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useChat } from '../../contexts/ChatContext';
import { DEFAULT_AVATAR_URL } from '../../lib/constants';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { formatDate } from '../../utils/helpers';

interface ChatPanelProps {
  projectId: string;
}

const ChatPanel: React.FC<ChatPanelProps> = ({ projectId }) => {
  const { user } = useAuth();
  const { messages, sendMessage, loadMessages, loading, error } = useChat();
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadMessages(projectId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId]); // Load messages when projectId changes

  useEffect(() => {
    scrollToBottom();
  }, [messages]); // Scroll to bottom when messages update

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && user) {
      sendMessage(projectId, newMessage);
      setNewMessage('');
    }
  };

  const renderMessage = (message: ChatMessage, currentUser: User | null) => {
    const isCurrentUser = message.sender === currentUser?.id;
    const avatar = message.senderName === 'Admin' ? 'https://picsum.photos/seed/admin/100/100' : currentUser?.avatarUrl || DEFAULT_AVATAR_URL;

    return (
      <div
        key={message.id}
        className={`flex items-start mb-4 ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
      >
        {!isCurrentUser && (
          <img
            className="h-8 w-8 rounded-full mr-3 object-cover"
            src={avatar}
            alt={`${message.senderName}'s avatar`}
          />
        )}
        <div
          className={`relative p-3 rounded-lg max-w-[70%] ${
            isCurrentUser
              ? 'bg-indigo-600 text-white dark:bg-indigo-700 rounded-br-none'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none'
          }`}
        >
          <p className="text-xs font-semibold mb-1">
            {isCurrentUser ? 'You' : message.senderName}
          </p>
          <p className="text-sm break-words">{message.content}</p>
          <p className="text-xs mt-1 text-right opacity-70">
            {formatDate(message.timestamp)}
          </p>
        </div>
        {isCurrentUser && (
          <img
            className="h-8 w-8 rounded-full ml-3 object-cover"
            src={avatar}
            alt={`${message.senderName}'s avatar`}
          />
        )}
      </div>
    );
  };

  return (
    <Card title="Project Chat" className="col-span-full lg:col-span-1 flex flex-col h-[500px]">
      <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
        {loading ? (
          <div className="flex justify-center items-center h-full">
            <LoadingSpinner size="lg" />
          </div>
        ) : error ? (
          <p className="text-red-600 dark:text-red-400 text-center py-4">Error loading messages: {error}</p>
        ) : messages.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center py-4">No messages yet. Start the conversation!</p>
        ) : (
          messages.map((msg) => renderMessage(msg, user))
        )}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={handleSendMessage} className="mt-4 flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-white dark:bg-gray-800">
        <Input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow !mb-0"
          disabled={!user || loading}
        />
        <Button type="submit" variant="primary" disabled={!user || loading || !newMessage.trim()}>
          <PaperAirplaneIcon className="h-5 w-5 mr-1" /> Send
        </Button>
      </form>
    </Card>
  );
};

export default ChatPanel;