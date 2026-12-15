export const MIN_MINUTES = 15;
export const DEFAULT_MAX_HOURS = 2;
export const ROOM_MAX_HOURS = {
  'Phòng Mai': 4,
};

const toMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

export function getMaxHours(roomName) {
  return ROOM_MAX_HOURS[roomName] ?? DEFAULT_MAX_HOURS;
}

export function checkDuration(startTime, endTime, roomName) {
  const length = toMinutes(endTime) - toMinutes(startTime);
  if (length < MIN_MINUTES) return 'Mỗi lịch cần dài ít nhất 15 phút';
  const maxHours = getMaxHours(roomName);
  if (length > maxHours * 60) {
    return roomName
      ? `${roomName} cho đặt tối đa ${maxHours} giờ`
      : `Mỗi lịch dài tối đa ${maxHours} giờ`;
  }
  return null;
}
