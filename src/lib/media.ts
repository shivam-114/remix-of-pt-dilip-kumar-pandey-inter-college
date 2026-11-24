import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/** Stored file references look like "media:<path>" (private bucket, served via signed URL). Others are plain URLs. */
export const MEDIA_PREFIX = "media:";

export async function uploadMedia(file: File, folder: string): Promise<string> {
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type });
  if (error) throw error;
  return MEDIA_PREFIX + path;
}

export async function deleteMedia(ref: string | null | undefined) {
  if (ref?.startsWith(MEDIA_PREFIX)) await supabase.storage.from("media").remove([ref.slice(MEDIA_PREFIX.length)]);
}

export function useMediaUrl(ref: string | null | undefined) {
  const needsSign = !!ref && ref.startsWith(MEDIA_PREFIX);
  const { data } = useQuery({
    queryKey: ["media-url", ref],
    enabled: needsSign,
    staleTime: 50 * 60_000,
    queryFn: async () => {
      const { data } = await supabase.storage.from("media").createSignedUrl(ref!.slice(MEDIA_PREFIX.length), 3600);
      return data?.signedUrl ?? "";
    },
  });
  if (!ref) return "";
  return needsSign ? (data ?? "") : ref;
}
