import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type UploadedImage, type Generation } from "@shared/routes";
import { apiRequest } from "@/lib/queryClient";

// Upload Image
export function useUploadImage() {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      // Note: We use fetch directly here because apiRequest sets Content-Type to application/json automatically if data is present
      // and we need browser to set multipart boundary
      const res = await fetch(api.upload.path, {
        method: api.upload.method,
        body: formData,
      });

      if (!res.ok) {
        if (res.status === 413) {
          throw new Error("File too large. Max size is 1GB.");
        }
        throw new Error("Failed to upload image");
      }
      
      return await res.json() as UploadedImage;
    },
  });
}

// Generate Wallpaper
type GenerateParams = {
  prompt: string;
  style: string;
  aspectRatio: string;
  uploadedImageId?: number;
};

export function useGenerateWallpaper() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: GenerateParams) => {
      const res = await apiRequest(api.generate.method, api.generate.path, data);
      return await res.json() as Generation;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.generations.list.path] });
    },
  });
}

// List Generations
export function useGenerations() {
  return useQuery({
    queryKey: [api.generations.list.path],
    queryFn: async () => {
      const res = await apiRequest(api.generations.list.method, api.generations.list.path);
      return await res.json() as Generation[];
    },
  });
}
