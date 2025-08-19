import localFont from "next/font/local";

export const nissanFont = localFont({
  src: [
    {
      path: "../../public/fonts/nissanbrand-light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/nissanbrand-regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/nissanbrand-bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-nissan",
  display: "swap",
});
