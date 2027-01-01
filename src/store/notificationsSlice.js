export const createNotificationsSlice = (set) => ({
  notifications: [],
  notificationsLoaded: false,
  setNotifications: (value) => set(() => ({ notifications: value, notificationsLoaded: true })),
});
