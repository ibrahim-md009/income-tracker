export const createNotificationsSlice = (set) => ({
  notifications: [],
  setNotifications: (value) => set(() => ({ notifications: value })),
});
