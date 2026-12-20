import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const BASE_URL = "https://backoffice.innerpece.com";

export function useDestinations() {
  return useQuery({
    queryKey: ["destinations"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/destination`);
      return response.data.destination_list || [];
    },
  });
}

export function useFooterContent() {
  return useQuery({
    queryKey: ["footer-content"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/footer-content`);
      return response.data;
    },
    staleTime: 1000 * 60 * 15,
    refetchOnMount: false,
  });
}

export function useHomeCombinedData() {
  return useQuery({
    queryKey: ["home-combined-data"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/get-combined-data`);
      return response.data.data;
    },
  });
}

export function useThemes() {
  return useQuery({
    queryKey: ["themes"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/theme`);
      return response.data.themes || [];
    },
  });
}

export function useStaysDestinations() {
  return useQuery({
    queryKey: ["stays-destinations"],
    queryFn: async () => {
      const response = await axios.get(
        `${BASE_URL}/api/v1/get-stay-destination`
      );
      return response.data.data || [];
    },
  });
}

export function useStaysHimachal(destination = 15) {
  return useQuery({
    queryKey: ["stays-list", destination],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/get-stays`, {
        params: { destination },
      });
      return response.data.data || [];
    },
  });
}

export function useFaq() {
  return useQuery({
    queryKey: ["faq"],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/faq`);
      return response.data.faqs || [];
    },
    staleTime: 1000 * 60 * 15,
    refetchOnMount: false,
  });
}

export function useProgramDetails({ programId, userId = null, specificProgramId = null }) {
  return useQuery({
    queryKey: [
      "program-details",
      String(programId || ""),
      userId || null,
      specificProgramId || null,
    ],
    queryFn: async () => {
      const response = specificProgramId
        ? await axios.post(`${BASE_URL}/api/v1/specific-program-details`, {
            program_id: specificProgramId,
          })
        : await axios.post(`${BASE_URL}/api/v1/get-program-details`, {
            program_id: programId,
            user_id: userId,
          });
      return response.data.data;
    },
    enabled: Boolean(specificProgramId || programId),
  });
}

export function useDestinationPrograms(destination) {
  return useQuery({
    queryKey: ["destination-programs", String(destination || "")],
    queryFn: async () => {
      const response = await axios.post(`${BASE_URL}/api/v1/get-program`, {
        destination,
      });
      return response.data;
    },
    enabled: Boolean(destination),
  });
}

export function useThemePrograms(theme) {
  return useQuery({
    queryKey: ["theme-programs", String(theme || "")],
    queryFn: async () => {
      const response = await axios.post(`${BASE_URL}/api/v1/get-program`, {
        theme,
      });
      return response.data;
    },
    enabled: Boolean(theme),
  });
}

export function useStaysByDestination(destination) {
  return useQuery({
    queryKey: ["stays-by-destination", String(destination || "")],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/get-stays`, {
        params: { destination },
      });
      return response.data;
    },
    enabled: Boolean(destination),
  });
}

export function useStayDetails({ programId, userId = null }) {
  return useQuery({
    queryKey: ["stay-details", String(programId || ""), userId || null],
    queryFn: async () => {
      const response = await axios.get(`${BASE_URL}/api/v1/get-stay-details`, {
        params: {
          program_id: programId,
          user_id: userId,
        },
      });
      return response.data;
    },
    enabled: Boolean(programId),
  });
}

export function usePricewisePrograms(priceCheck) {
  return useQuery({
    queryKey: ["pricewise-programs", String(priceCheck || "")],
    queryFn: async () => {
      const response = await axios.get(
        `${BASE_URL}/api/v1/get-pricewise-programs`,
        {
          params: { price_check: priceCheck },
        }
      );
      return response.data.packages || [];
    },
    enabled: Boolean(priceCheck),
  });
}
