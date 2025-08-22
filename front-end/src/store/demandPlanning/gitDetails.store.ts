import { create } from "zustand";
import { handleRequest } from "util/helper/store.helper";
import { getGitDetails } from "Service/api/demandPlanning.service"; 


interface GitDetailsStore {
  gitDetails: any;
  actions: {
    getGitDetails: () => Promise<any>;
    createGitDetail: (data: GitDetailsFormType) => Promise<any>;
  };
}

const useGitDetailsStore = create<GitDetailsStore>((set) => ({
  gitDetails: null, // stores Git details after fetching from backend

  actions: {
    getGitDetails: async () => {
      return await handleRequest(set, async () => {
        const response = await getGitDetails();
        set({ gitDetails: response });
        return response;
      }, "");
    },

    createGitDetail: async (data: GitDetailsFormType) => {
      return await handleRequest(set, async () => {
        const response = await createGitDetail(data);
        return response;
      }, "");
    },
  },
}));

// Hooks to use in components
export const useGitDetailsStoreActions = () =>
  useGitDetailsStore((state) => state.actions);

export const useGitDetailsData = () =>
  useGitDetailsStore((state) => state.gitDetails);
