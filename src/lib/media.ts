import { supabase } from './supabase';

export type MediaFolder = 'background' | 'gallery' | 'video' | 'music';

export interface UploadOptions {
  // Supabase's storage client doesn't expose upload progress, so this currently only ever
  // fires once (0) at the start and is otherwise unused - kept for API compatibility with callers.
  onProgress?: (fraction: number) => void;
}

const BUCKET = 'media';

function guessExtension(uri: string, fallback: string): string {
  const match = /\.([a-zA-Z0-9]+)(?:\?.*)?$/.exec(uri);
  return match ? match[1] : fallback;
}

export async function uploadMediaFile(
  localUri: string,
  folder: MediaFolder,
  { onProgress }: UploadOptions = {},
): Promise<string> {
  onProgress?.(0);

  const response = await fetch(localUri);
  const blob = await response.blob();

  const extension = guessExtension(localUri, folder === 'music' ? 'mp3' : folder === 'video' ? 'mp4' : 'jpg');
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
  const path = `${folder}/${fileName}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, blob, {
    contentType: blob.type || undefined,
  });
  if (error) throw error;

  onProgress?.(1);

  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
