import React, { createContext, useState, useContext, useEffect, useCallback, ReactNode, useRef } from 'react';
import { ChatContextType, ChatMessage, Message, MessageType, UserRole } from '../types';
import { socket } from '../lib/socket';
import { useAuth } from './AuthContext';
import * as chatService from '../services/chatService';
import { formatDate, generateUUID } from '../utils/helpers';

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const currentProjectIdRef = useRef<string | null>(null);

  const formatMessageForClient = useCallback((msg: Message): ChatMessage => {
    const senderName = msg.user?.name || (msg.user?.role === UserRole.Admin ? 'Admin' : 'Unknown User');
    return {
      id: msg.id,
      sender: msg.userId || 'system',
      senderName: msg.messageType === MessageType.System ? 'System' : senderName,
      content: msg.content,
      timestamp: msg.timestamp,
      isCurrentUser: user?.id === msg.userId,
    };
  }, [user]);


  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }

    const onConnect = () => console.log('Socket Connected');
    const onDisconnect = () => console.log('Socket Disconnected');
    const onChatMessage = (message: Message) => {
      console.log('Received socket message:', message);
      if (message.projectId === currentProjectIdRef.current) {
        setMessages((prevMessages) => [...prevMessages, formatMessageForClient(message)]);
      }
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('chatMessage', onChatMessage);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('chatMessage', onChatMessage);
    };
  }, [formatMessageForClient]);

  const loadMessages = useCallback(async (projectId: string) => {
    if (!user) {
      setError('Authentication required to load messages.');
      return;
    }
    setLoading(true);
    setError(null);
    currentProjectIdRef.current = projectId; // Keep track of the current project

    try {
      const fetchedMessages = await chatService.getMessages(projectId);
      setMessages(fetchedMessages.map(formatMessageForClient));
    } catch (err) {
      setError('Failed to load messages.');
      console.error('Error loading messages:', err);
    } finally {
      setLoading(false);
    }
  }, [user, formatMessageForClient]);

  const sendMessage = useCallback(async (projectId: string, content: string) => {
    if (!user) {
      setError('Authentication required to send messages.');
      return;
    }

    const newMessagePayload = {
      id: generateUUID(), // Client-side ID for immediate display
      projectId,
      userId: user.id,
      content,
      timestamp: new Date().toISOString(),
      isRead: false, // Will be handled by backend
      messageType: MessageType.Text,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    };

    // Optimistically update UI
    setMessages((prevMessages) => [...prevMessages, formatMessageForClient(newMessagePayload)]);

    try {
      // Send message to backend via Socket.IO
      socket.emit('sendMessage', newMessagePayload);
      // Backend should then persist the message and broadcast it.
      // We assume the broadcasted message will contain the actual server-generated ID and timestamp.
    } catch (err) {
      setError('Failed to send message.');
      console.error('Error sending message:', err);
      // Revert optimistic update if sending fails (optional, more complex)
      setMessages((prevMessages) => prevMessages.filter(msg => msg.id !== newMessagePayload.id));
    }
  }, [user, formatMessageForClient]);

  const value = {
    messages,
    sendMessage,
    loadMessages,
    loading,
    error,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};