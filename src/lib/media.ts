import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { storage } from './firebase';

export type MediaFolder = 'background' | 'gallery' | 'video' | 'music';

export interface UploadOptions {
  onProgress?: (fraction: number) => void;
}

function guessExtension(uri: string, fallback: string): string {
  const match = /\.([a-zA-Z0-9]+)(?:\?.*)?$/.exec(uri);
  return match ? match[1] : fallback;
}

export async function uploadMediaFile(
  localUri: string,
  folder: MediaFolder,
  { onProgress }: UploadOptions = {},
): Promise<string> {
  const response = await fetch(localUri);
  const blob = await response.blob();

  const extension = guessExtension(localUri, folder === 'music' ? 'mp3' : folder === 'video' ? 'mp4' : 'jpg');
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${extension}`;
  const storageRef = ref(storage, `media/${folder}/${fileName}`);

  const task = uploadBytesResumable(storageRef, blob);

  await new Promise<void>((resolve, reject) => {
    task.on(
      'state_changed',
      (snapshot) => {
        onProgress?.(snapshot.bytesTransferred / snapshot.totalBytes);
      },
      reject,
      () => resolve(),
    );
  });

  return getDownloadURL(storageRef);
}
