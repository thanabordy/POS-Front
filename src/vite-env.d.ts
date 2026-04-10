/// <reference types="vite/client" />

/* ── CSS Modules ────────────────────────────────────────────────
   ให้ TypeScript รู้จักไฟล์ .module.css ว่าเป็น object ที่มี key เป็น className
   ---------------------------------------------------------------- */
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}
