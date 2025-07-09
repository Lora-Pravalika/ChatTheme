import { io } from 'socket.io-client';

const socket = io('http://localhost:3000');

const currentUserId = 'user1';
const targetUserId = 'user2';
const roomId = [currentUserId, targetUserId].sort().join('_');

socket.emit('join_room', roomId);

socket.emit('send_message', {
  room: roomId,
  sender: currentUserId,
  receiver: targetUserId,
  content: 'Hello privately!',
  timestamp: new Date(),
});

socket.on('receive_message', (data) => {
  console.log('📥 New private message received:', data);
});
