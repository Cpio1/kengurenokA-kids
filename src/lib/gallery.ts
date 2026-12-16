export type GalleryItem = {
  type: "image" | "video";
  thumb: string | null;
  full: string;
  width: number;
  height: number;
  caption: { kk: string; ru: string } | null;
};
