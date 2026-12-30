import { getErrorMsg } from "../utils/errors";
import { saveSettings } from "@/services/settingsServices";
export const useSaveSettings = (section) => {

  return async (draft) => {
    try {
      await saveSettings({ [section]: draft });
    } catch (error) {
      alert(getErrorMsg(error));
    }
  };
};
