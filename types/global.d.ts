// Allow importing CSS files as side-effect imports
declare module "*.css";

// Allow importing image files
declare module "*.svg" {
  const content: string;
  export default content;
}

declare module "*.png" {
  const content: string;
  export default content;
}

declare module "*.jpg" {
  const content: string;
  export default content;
}

declare module "*.jpeg" {
  const content: string;
  export default content;
}

declare module "*.avif" {
  const content: string;
  export default content;
}
