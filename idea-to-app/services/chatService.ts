import { Message, MessageType, UserRole } from '../types';
import { generateUUID } from '../utils/helpers';
import { MOCK_ADMIN_USER, MOCK_USER } from './mockAuthData';

// Mock database for messages (persisted across refreshes for demonstration)
const loadMockMessages = (): Message[] => {
  try {
    const stored = localStorage.getItem('mockMessages');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load mock messages from localStorage', error);
    return [];
  }
};

const saveMockMessages = (messages: Message[]) => {
  try {
    localStorage.setItem('mockMessages', JSON.stringify(messages));
  } catch (error) {
    console.error('Failed to save mock messages to localStorage', error);
  }
};

let mockMessages: Message[] = loadMockMessages();

if (mockMessages.length === 0) {
  mockMessages = [
    {
      id: 'msg-001',
      projectId: 'proj-001',
      userId: MOCK_USER.id,
      user: MOCK_USER,
      content: 'Hi, I just submitted a request for an e-commerce website redesign. Looking forward to discussing it!',
      timestamp: '2024-07-15T14:35:00Z',
      isRead: false,
      messageType: MessageType.Text,
    },
    {
      id: 'msg-002',
      projectId: 'proj-001',
      userId: MOCK_ADMIN_USER.id,
      user: MOCK_ADMIN_USER,
      content: 'Hello! Thanks for your submission. Our team is reviewing it and will get back to you shortly.',
      timestamp: '2024-07-15T14:38:00Z',
      isRead: false,
      messageType: MessageType.Text,
    },
    {
      id: 'msg-003',
      projectId: 'proj-001',
      userId: undefined, // System message
      user: undefined,
      content: 'Project status updated to In Progress.',
      timestamp: '2024-07-15T14:39:00Z',
      isRead: false,
      messageType: MessageType.System,
    },
    {
      id: 'msg-004',
      projectId: 'proj-003',
      userId: MOCK_ADMIN_USER.id,
      user: MOCK_ADMIN_USER,
      content: 'The AI Content Summarizer tool has been completed and delivered!',
      timestamp: '2024-11-20T10:05:00Z',
      isRead: false,
      messageType: MessageType.Text,
    },
  ];
  saveMockMessages(mockMessages);
}

export const getMessages = async (projectId: string): Promise<Message[]> => {
  console.log('Fetching messages for project:', projectId);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockMessages.filter(msg => msg.projectId === projectId).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()));
    }, 500);
  });
};

export const addMessage = async (newMessage: Message): Promise<Message> => {
  console.log('Adding message:', newMessage);
  return new Promise((resolve) => {
    setTimeout(() => {
      newMessage.id = generateUUID();
      newMessage.timestamp = new Date().toISOString();
      mockMessages.push(newMessage);
      saveMockMessages(mockMessages); // Save to mock storage
      resolve(newMessage);
    }, 200);
  });
};
