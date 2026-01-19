import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import API from "../services/api";

export function useAllMovies() {
  return useQuery({
    queryKey: ["movies"],
    queryFn: async () => {
      const { data } = await API.get("/movies");
      return data.data;
    },
  });
}

export function useMovieDetails(id) {
  return useQuery({
    queryKey: ["movie", id],
    queryFn: async () => {
      const { data } = await API.get(`/movies/${id}`);
      return data.data;
    },
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, isFavorite }) => {
      const { data } = await API.put(`/movies/${id}/favorite`, { isFavorite });
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movies"] });
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      queryClient.invalidateQueries({ queryKey: ["movie"] });
    },
  });
}

export function useFavorites() {
  return useQuery({
    queryKey: ["favorites"],
    queryFn: async () => {
      const { data } = await API.get("/movies/favorites/list");
      return data.data;
    },
  });
}
